import { randomInt } from 'node:crypto';

import { withTransaction } from '#config/db.js';
import { env } from '#config/env.js';
import {
  LOCATION_ADDRESS_MAX_LENGTH,
  LOCATION_NAME_MAX_LENGTH,
} from '#constants/location.constants.js';
import {
  ConflictError,
  NotFoundError,
  ValidationError,
} from '#errors/app-error.js';
import { googlePlacesClient } from '#integrations/google/places/google-places.client.js';
import { clampText } from '#utils/clamp-text.js';

import {
  FINAL_TRIP_STATUSES,
  TRIP_ID_ALPHABET,
  TRIP_ID_MAX_ATTEMPTS,
  TRIP_ID_PREFIX,
  TRIP_ID_SUFFIX_LENGTH,
  TRIP_LIST_ROLE,
  TRIP_STATUS,
  type TripListRole,
  type TripListView,
} from './trip.constants.js';
import { mapTrip, mapTripInvite } from './trip.mapper.js';
import * as tripRepository from './trip.repository.js';
import type {
  JoinTripResult,
  LocationRow,
  PublicTrip,
  PublicTripInvite,
  PublicTripList,
  TripParticipantRow,
  TripRow,
} from './trip.types.js';

const createTrip = async (
  name: string,
  destinationPlaceId: string,
  arriveBy: Date,
  userId: string,
): Promise<PublicTrip> => {
  const placeDetails =
    await googlePlacesClient.getPlaceDetails(destinationPlaceId);

  if (!placeDetails) {
    throw new ValidationError([
      {
        field: 'destinationPlaceId',
        message: 'Destination place not found.',
      },
    ]);
  }

  const createdTrip = await withTransaction(async () => {
    const location = await tripRepository.insertLocation({
      // Google's labels are unbounded; `locations.name` is VARCHAR(255).
      name: clampText(placeDetails.name, LOCATION_NAME_MAX_LENGTH),
      address: clampText(placeDetails.address, LOCATION_ADDRESS_MAX_LENGTH),
      lat: placeDetails.lat,
      lng: placeDetails.lng,
    });

    // ON CONFLICT keeps the transaction alive on an ID collision, so retry here.
    for (let attempt = 0; attempt < TRIP_ID_MAX_ATTEMPTS; attempt++) {
      const trip = await tripRepository.insertTrip({
        tripId: generateTripId(),
        name,
        arriveBy,
        createdBy: userId,
        destinationLocationId: location.id,
      });

      if (trip) {
        const participant = await tripRepository.insertTripParticipant({
          tripRowId: trip.id,
          userId,
          isOwner: true,
        });

        if (!participant) {
          throw new Error('Failed to insert trip participant');
        }

        return { trip, location, participant };
      }
    }

    throw new Error('Failed to generate a unique trip ID.');
  });

  return mapTrip(createdTrip.trip, createdTrip.location, [
    createdTrip.participant,
  ]);
};

// The status a trip really has right now. The stored status stays `created`
// until a job writes `expired` (TT-34), so an overdue trip is reported as
// expired. isOverdue comes from the repository, computed by the database.
const withEffectiveStatus = (trip: TripRow, isOverdue: boolean): TripRow =>
  isOverdue ? { ...trip, status: TRIP_STATUS.EXPIRED } : trip;

const getTrip = async (userId: string, tripId: string): Promise<PublicTrip> => {
  const tripWithDestination =
    await tripRepository.findTripWithDestinationByTripId(
      tripId,
      env.overdueGraceHours,
    );

  if (!tripWithDestination) {
    throw new NotFoundError('Trip not found.');
  }

  const tripParticipants = await tripRepository.findTripParticipantsByTripRowId(
    tripWithDestination.trip.id,
  );
  const isUserTripParticipant = tripParticipants.some(
    (participant) => participant.user_id === userId,
  );

  if (!isUserTripParticipant) {
    throw new NotFoundError('Trip not found.');
  }

  return mapTrip(
    withEffectiveStatus(
      tripWithDestination.trip,
      tripWithDestination.isOverdue,
    ),
    tripWithDestination.location,
    tripParticipants,
  );
};

const getTrips = async (
  userId: string,
  view: TripListView | undefined,
  role: TripListRole,
): Promise<PublicTripList> => {
  const isOwner =
    role === TRIP_LIST_ROLE.ALL ? null : role === TRIP_LIST_ROLE.OWNER;

  const tripsWithDestination =
    await tripRepository.findTripsWithDestinationByUserId(
      userId,
      view,
      isOwner,
      env.overdueGraceHours,
    );

  if (tripsWithDestination.length === 0) {
    return { trips: [] };
  }

  const participants = await tripRepository.findTripParticipantsByTripRowIds(
    tripsWithDestination.map(({ trip }) => trip.id),
  );

  const participantsByTripRowId = new Map<string, TripParticipantRow[]>();

  for (const participant of participants) {
    const tripParticipants = participantsByTripRowId.get(
      participant.trip_row_id,
    );

    if (tripParticipants) {
      tripParticipants.push(participant);
    } else {
      participantsByTripRowId.set(participant.trip_row_id, [participant]);
    }
  }

  return {
    trips: tripsWithDestination.map(({ trip, location, isOverdue }) =>
      mapTrip(
        withEffectiveStatus(trip, isOverdue),
        location,
        participantsByTripRowId.get(trip.id) ?? [],
      ),
    ),
  };
};

const generateTripId = () => {
  let suffix = '';

  for (let i = 0; i < TRIP_ID_SUFFIX_LENGTH; i++) {
    suffix += TRIP_ID_ALPHABET.charAt(randomInt(TRIP_ID_ALPHABET.length));
  }

  return `${TRIP_ID_PREFIX}${suffix}`;
};

const getTripInvite = async (
  userId: string,
  tripId: string,
): Promise<PublicTripInvite> => {
  const invite = await tripRepository.findTripWithDestinationAndHostByTripId(
    tripId,
    env.overdueGraceHours,
  );

  if (!invite) {
    throw new NotFoundError('Trip not found.');
  }

  const participant =
    await tripRepository.findTripParticipantByTripRowIdAndUserId(
      invite.trip.id,
      userId,
    );

  return mapTripInvite(
    withEffectiveStatus(invite.trip, invite.isOverdue),
    invite.location,
    invite.hostName,
    participant !== undefined,
  );
};

const toJoinTripResult = async (
  tripWithDestination: { trip: TripRow; location: LocationRow },
  created: boolean,
): Promise<JoinTripResult> => {
  const participants = await tripRepository.findTripParticipantsByTripRowId(
    tripWithDestination.trip.id,
  );

  return {
    trip: mapTrip(
      tripWithDestination.trip,
      tripWithDestination.location,
      participants,
    ),
    created,
  };
};

const joinTrip = async (
  userId: string,
  tripId: string,
): Promise<JoinTripResult> => {
  const tripWithOverdue = await tripRepository.findTripWithDestinationByTripId(
    tripId,
    env.overdueGraceHours,
  );

  if (!tripWithOverdue) {
    throw new NotFoundError('Trip not found.');
  }

  const tripWithDestination = {
    trip: withEffectiveStatus(tripWithOverdue.trip, tripWithOverdue.isOverdue),
    location: tripWithOverdue.location,
  };

  const existing = await tripRepository.findTripParticipantByTripRowIdAndUserId(
    tripWithDestination.trip.id,
    userId,
  );

  if (existing) {
    return toJoinTripResult(tripWithDestination, false);
  }

  // Status is from the read above. Re-fetch and lock the trip row in one
  // transaction with the insert when end-trip can run concurrently with join.
  if (FINAL_TRIP_STATUSES.includes(tripWithDestination.trip.status)) {
    throw new ConflictError('This trip can no longer be joined.');
  }

  const participant = await tripRepository.insertTripParticipant({
    tripRowId: tripWithDestination.trip.id,
    userId,
    isOwner: false,
  });

  // No row means a concurrent join by the same user won the unique constraint.
  return toJoinTripResult(tripWithDestination, participant !== undefined);
};

const getActiveTripForParticipant = async (
  userId: string,
  tripId: string,
): Promise<TripRow> => {
  const tripWithDestination =
    await tripRepository.findTripWithDestinationByTripId(
      tripId,
      env.overdueGraceHours,
    );

  if (!tripWithDestination) {
    throw new NotFoundError('Trip not found.');
  }

  const tripParticipant =
    await tripRepository.findTripParticipantByTripRowIdAndUserId(
      tripWithDestination.trip.id,
      userId,
    );

  if (!tripParticipant) {
    throw new NotFoundError('Trip not found.');
  }

  const isActiveTrip = tripWithDestination.trip.status === TRIP_STATUS.ACTIVE;

  if (!isActiveTrip) {
    throw new ConflictError('Trip is not active.');
  }

  return tripWithDestination.trip;
};

export {
  createTrip,
  getTrip,
  getTripInvite,
  getTrips,
  joinTrip,
  getActiveTripForParticipant,
};

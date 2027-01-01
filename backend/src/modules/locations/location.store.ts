import type {
  ParticipantLocation,
  ParticipantLocationWithUserId,
} from './location.types.js';

type LocationsByUserId = Map<string, ParticipantLocation>;

// Live positions are kept in memory on purpose: only the latest one per
// participant matters, and phones send a new one soon after a restart clears it.
const locationsByTripRowId = new Map<string, LocationsByUserId>();

const saveParticipantLocation = (
  tripRowId: string,
  userId: string,
  location: ParticipantLocation,
): ParticipantLocation => {
  let tripLocations = locationsByTripRowId.get(tripRowId);

  if (!tripLocations) {
    tripLocations = new Map<string, ParticipantLocation>();
    locationsByTripRowId.set(tripRowId, tripLocations);
  }

  const existingLocation = tripLocations.get(userId);

  // Phones can send readings late or out of order, so never let an older one
  // replace a newer one.
  if (existingLocation && location.recordedAt < existingLocation.recordedAt) {
    return existingLocation;
  }

  tripLocations.set(userId, location);

  return location;
};

const getParticipantLocations = (
  tripRowId: string,
): ParticipantLocationWithUserId[] => {
  const tripLocations = locationsByTripRowId.get(tripRowId);

  if (!tripLocations) {
    return [];
  }

  return Array.from(tripLocations, ([userId, location]) => ({
    ...location,
    userId,
  }));
};

const deleteParticipantLocation = (tripRowId: string, userId: string): void => {
  const tripLocations = locationsByTripRowId.get(tripRowId);

  if (!tripLocations) {
    return;
  }

  tripLocations.delete(userId);

  if (tripLocations.size === 0) {
    locationsByTripRowId.delete(tripRowId);
  }
};

const deleteTripLocations = (tripRowId: string): void => {
  locationsByTripRowId.delete(tripRowId);
};

export {
  saveParticipantLocation,
  getParticipantLocations,
  deleteParticipantLocation,
  deleteTripLocations,
};

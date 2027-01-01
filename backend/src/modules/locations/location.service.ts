import { getActiveTripForParticipant } from '#modules/trips/trip.service.js';

import * as store from './location.store.js';
import type { ParticipantLocation } from './location.types.js';

const saveParticipantLocation = async (
  userId: string,
  tripId: string,
  location: ParticipantLocation,
): Promise<ParticipantLocation> => {
  const trip = await getActiveTripForParticipant(userId, tripId);

  const participantLocation = store.saveParticipantLocation(
    trip.id,
    userId,
    location,
  );

  return participantLocation;
};

export { saveParticipantLocation };

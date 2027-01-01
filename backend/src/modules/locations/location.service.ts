import { getActiveTripForParticipant } from '#modules/trips/trip.service.js';

import type { SaveParticipantLocationBody } from './location.schema.js';
import * as store from './location.store.js';
import type { PublicParticipantLocation } from './location.types.js';

const saveParticipantLocation = async (
  userId: string,
  tripId: string,
  location: SaveParticipantLocationBody,
): Promise<PublicParticipantLocation> => {
  const trip = await getActiveTripForParticipant(userId, tripId);

  const participantLocation = store.saveParticipantLocation(
    trip.id,
    userId,
    location,
  );

  return { ...participantLocation, userId };
};

export { saveParticipantLocation };

import { FINAL_TRIP_STATUSES, type FinalTripStatus } from './constants';
import { type TripStatus } from './types';

const isFinalTripStatus = (status: TripStatus): status is FinalTripStatus => {
  return FINAL_TRIP_STATUSES.some((finalStatus) => finalStatus === status);
};

export { isFinalTripStatus };

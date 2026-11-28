import { isTripExpired } from './isTripExpired';
import type { Trip } from './types';

// A trip is past when it ended, or when it was never started and its arrival
// time has passed (expired).
const isTripPast = (trip: Trip, now = new Date()) =>
  trip.status === 'ended' || isTripExpired(trip, now);

export { isTripPast };

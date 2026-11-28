import { isTripExpired } from './isTripExpired';
import { isTripPast } from './isTripPast';
import type { Trip } from './types';

const arrivalTime = (trip: Trip) =>
  trip.arriveBy ? new Date(trip.arriveBy).getTime() : 0;

// Upcoming: live trips first, then planned trips that haven't expired.
// Past: ended or expired trips, most recent first.
const splitTripsByTime = (trips: Trip[], now = new Date()) => {
  const live = trips.filter((trip) => trip.status === 'started');
  const planned = trips.filter(
    (trip) => trip.status === 'created' && !isTripExpired(trip, now),
  );
  const past = trips
    .filter((trip) => isTripPast(trip, now))
    .sort((a, b) => arrivalTime(b) - arrivalTime(a));

  return { upcoming: [...live, ...planned], past };
};

export { splitTripsByTime };

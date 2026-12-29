const ROUTES = {
  HOME: '/',
  CREATE_TRIP: '/trips/new',
  TRIPS: '/trips',
  TRIP: '/trips/:tripId',
  JOIN: '/join/:tripId',
} as const;

const joinTripPath = (tripId: string) => `/join/${encodeURIComponent(tripId)}`;

const tripPath = (tripId: string) => `/trips/${encodeURIComponent(tripId)}`;

export { ROUTES, joinTripPath, tripPath };

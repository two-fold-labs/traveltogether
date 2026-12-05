const ROUTES = {
  HOME: '/',
  CREATE_TRIP: '/trips/new',
  TRIPS: '/trips',
  JOIN: '/join/:tripId',
} as const;

const joinTripPath = (tripId: string) => `/join/${encodeURIComponent(tripId)}`;

export { ROUTES, joinTripPath };

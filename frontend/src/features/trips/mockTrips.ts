import type { Trip, TripStatus } from './types';

// TODO(TT-9): remove once My Trips reads from useTrips()

const MS_PER_DAY = 24 * 60 * 60 * 1000;

interface MockTripInput {
  id: string;
  name: string;
  destination: string;
  status: TripStatus;
  // Arrival relative to now, in days; negative = in the past
  arriveInDays: number;
  isOwner: boolean;
}

const MOCK_TRIPS: MockTripInput[] = [
  {
    id: 'mock-1',
    name: 'Weekend in Napa',
    destination: 'Napa Valley, CA',
    status: 'started',
    arriveInDays: 0.2,
    isOwner: true,
  },
  {
    id: 'mock-2',
    name: 'Tahoe Ski Trip',
    destination: 'South Lake Tahoe, CA',
    status: 'created',
    arriveInDays: 3,
    isOwner: true,
  },
  {
    id: 'mock-3',
    name: 'Big Sur Road Trip',
    destination: 'Big Sur, CA',
    status: 'created',
    arriveInDays: 10,
    isOwner: false,
  },
  {
    id: 'mock-4',
    name: 'Yosemite Camping',
    destination: 'Yosemite Valley, CA',
    status: 'created',
    arriveInDays: 24,
    isOwner: false,
  },
  {
    id: 'mock-5',
    name: 'Santa Cruz Beach Day',
    destination: 'Santa Cruz Beach Boardwalk',
    status: 'ended',
    arriveInDays: -4,
    isOwner: true,
  },
  {
    id: 'mock-6',
    name: 'Concert in LA',
    destination: 'Hollywood Bowl, Los Angeles',
    status: 'created',
    arriveInDays: -12,
    isOwner: false,
  },
];

const getMockTrips = (currentUserId: string, now = new Date()): Trip[] =>
  MOCK_TRIPS.map((mock) => ({
    tripId: mock.id,
    name: mock.name,
    arriveBy: new Date(
      now.getTime() + mock.arriveInDays * MS_PER_DAY,
    ).toISOString(),
    status: mock.status,
    createdAt: now.toISOString(),
    destination: { name: mock.destination, address: '', lat: 0, lng: 0 },
    participants: [
      {
        id: `${mock.id}-me`,
        tripId: mock.id,
        userId: currentUserId,
        isOwner: mock.isOwner,
        joinedAt: now.toISOString(),
      },
    ],
  }));

export { getMockTrips };

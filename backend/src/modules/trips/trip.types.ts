import type { PublicLocation } from '#types/public-location.js';

import { type TripStatus } from './trip.constants.js';

export type TripRow = {
  id: string;
  trip_id: string;
  name: string;
  arrive_by: Date;
  status: TripStatus;
  created_at: Date;
  started_at: Date | null;
  ended_at: Date | null;
  destination_location_id: string;
  created_by: string;
};

export type LocationRow = {
  id: string;
  name: string;
  address: string | null;
  latitude: string;
  longitude: string;
};

export type TripWithDestinationRow = TripRow & {
  location_id: string;
  location_name: string;
  location_address: string | null;
  location_latitude: string;
  location_longitude: string;
};

export type TripWithDestinationAndOverdueRow = TripWithDestinationRow & {
  is_overdue: boolean;
};

export type TripWithDestinationAndHostRow = TripWithDestinationAndOverdueRow & {
  host_name: string | null;
};

export type TripParticipantRow = {
  id: string;
  trip_row_id: string;
  user_id: string;
  is_owner: boolean;
  joined_at: Date;
  // null until the participant picks a starting point when starting a journey.
  // People who joined before migration 7 may already have one.
  source_location_id: string | null;
};

export type TripParticipantWithNameRow = TripParticipantRow & {
  name: string;
};

export type PublicParticipant = {
  id: string;
  tripId: string;
  userId: string;
  userName: string;
  isOwner: boolean;
  joinedAt: Date;
};

export type PublicTrip = {
  tripId: string;
  name: string;
  arriveBy: Date;
  status: TripStatus;
  createdAt: Date;
  destination: PublicLocation;
  participants: PublicParticipant[];
};

export type PublicTripList = {
  trips: PublicTrip[];
};

export type PublicTripInvite = {
  tripId: string;
  name: string;
  arriveBy: Date;
  status: TripStatus;
  hostName: string;
  destination: PublicLocation;
  alreadyJoined: boolean;
};

export type JoinTripResult = {
  trip: PublicTrip;
  created: boolean;
};

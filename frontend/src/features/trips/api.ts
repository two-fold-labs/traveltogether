import { request } from '@/lib/apiClient';

import type { TripListRole, TripListView } from './constants';
import type {
  CreateTripRequest,
  GetTripsResponse,
  JoinTripResponse,
  PlaceSearchResponse,
  Trip,
  TripInviteResponse,
} from './types';

const searchPlaces = async (
  searchText: string,
  lat: string,
  lng: string,
  signal?: AbortSignal,
) => {
  const params = new URLSearchParams({ q: searchText, lat, lng });
  const path = `/places/search?${params.toString()}`;

  return request<PlaceSearchResponse>(path, {
    method: 'GET',
    signal,
  });
};

const createTrip = async (requestBody: CreateTripRequest) => {
  return request<Trip>('/trips', {
    method: 'POST',
    body: requestBody,
  });
};

const getTrips = async (
  view?: TripListView,
  role?: TripListRole,
  signal?: AbortSignal,
) => {
  const params = new URLSearchParams();

  if (view) {
    params.set('view', view);
  }

  if (role) {
    params.set('role', role);
  }

  const query = params.toString();
  const path = query ? `/trips?${query}` : '/trips';

  return request<GetTripsResponse>(path, {
    method: 'GET',
    signal,
  });
};

const getTripInvite = async (tripId: string, signal?: AbortSignal) => {
  const path = `/trips/${encodeURIComponent(tripId)}/invite`;

  return request<TripInviteResponse>(path, {
    method: 'GET',
    signal,
  });
};

const joinTrip = async (tripId: string) => {
  const path = `/trips/${encodeURIComponent(tripId)}/participants`;

  return request<JoinTripResponse>(path, {
    method: 'POST',
  });
};

export { searchPlaces, createTrip, getTrips, getTripInvite, joinTrip };

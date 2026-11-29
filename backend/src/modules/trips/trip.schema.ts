import * as z from 'zod';

import {
  LATITUDE_MAX,
  LATITUDE_MIN,
  LOCATION_ADDRESS_MAX_LENGTH,
  LOCATION_NAME_MAX_LENGTH,
  LONGITUDE_MAX,
  LONGITUDE_MIN,
} from '#constants/location.constants.js';
import {
  PLACE_ID_MAX_LENGTH,
  PLACE_ID_PATTERN,
} from '#constants/place.constants.js';

import {
  TRIP_ID_PATTERN,
  TRIP_LIST_ROLE,
  TRIP_LIST_VIEW,
} from './trip.constants.js';

const createTripSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must be at most 100 characters'),
    destinationPlaceId: z
      .string()
      .trim()
      .min(1)
      .max(PLACE_ID_MAX_LENGTH)
      .regex(PLACE_ID_PATTERN),
    arriveBy: z.coerce.date(),
  })
  .refine((data) => data.arriveBy > new Date(), {
    error: 'ArriveBy must be in future',
    path: ['arriveBy'],
  });

const getTripsSchema = z.object({
  view: z.enum(TRIP_LIST_VIEW).optional(),
  role: z.enum(TRIP_LIST_ROLE).default(TRIP_LIST_ROLE.ALL),
});

const getTripSchema = z.object({
  tripId: z.string().trim().toUpperCase().regex(TRIP_ID_PATTERN),
});

const joinTripSchema = z.object({
  sourceLocation: z.object({
    name: z.string().trim().min(1).max(LOCATION_NAME_MAX_LENGTH),
    address: z.string().trim().max(LOCATION_ADDRESS_MAX_LENGTH),
    lat: z.number().min(LATITUDE_MIN).max(LATITUDE_MAX),
    lng: z.number().min(LONGITUDE_MIN).max(LONGITUDE_MAX),
  }),
});

export type GetTripsQuery = z.infer<typeof getTripsSchema>;

export type GetTripParams = z.infer<typeof getTripSchema>;

export type CreateTripBody = z.infer<typeof createTripSchema>;

export type JoinTripBody = z.infer<typeof joinTripSchema>;

export { createTripSchema, getTripsSchema, getTripSchema, joinTripSchema };

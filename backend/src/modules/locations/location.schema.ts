import * as z from 'zod';

import {
  LATITUDE_MAX,
  LATITUDE_MIN,
  LONGITUDE_MAX,
  LONGITUDE_MIN,
} from '#constants/location.constants.js';

import { MAX_CLOCK_SKEW_MS } from './location.constants.js';

const saveParticipantLocationSchema = z.object({
  lat: z.number().min(LATITUDE_MIN).max(LATITUDE_MAX),
  lng: z.number().min(LONGITUDE_MIN).max(LONGITUDE_MAX),
  accuracy: z.number().nonnegative(),
  recordedAt: z.iso
    .datetime()
    .transform((value) => new Date(value))
    .refine(
      (recordedAt) => recordedAt.getTime() <= Date.now() + MAX_CLOCK_SKEW_MS,
      'recordedAt must not be in the future',
    ),
});

export type SaveParticipantLocationBody = z.infer<
  typeof saveParticipantLocationSchema
>;

export { saveParticipantLocationSchema };

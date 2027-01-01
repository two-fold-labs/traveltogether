import type { RequestHandler } from 'express';

import { getUserId } from '#middlewares/auth.middleware.js';
import { getTripSchema } from '#modules/trips/trip.schema.js';

import { saveParticipantLocationSchema } from './location.schema.js';
import * as locationService from './location.service.js';

const saveParticipantLocation: RequestHandler = async (req, res, next) => {
  try {
    const userId = getUserId(res);
    const location = saveParticipantLocationSchema.parse(req.body);
    const { tripId } = getTripSchema.parse(req.params);

    const response = await locationService.saveParticipantLocation(
      userId,
      tripId,
      location,
    );

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

export { saveParticipantLocation };

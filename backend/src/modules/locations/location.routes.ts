import { Router } from 'express';

import { saveParticipantLocation } from './location.controller.js';

const router = Router();

router.post('/:tripId/location', saveParticipantLocation);

export default router;

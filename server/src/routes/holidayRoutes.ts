import { Router } from 'express';
import { getHolidays } from '../controllers/holidayController.js';

const router = Router();

router.get('/:year/:countryCode', getHolidays);

export default router;

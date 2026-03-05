import { Request, Response } from 'express';
import { getPublicHolidays } from '../services/holidayService.js';

export const getHolidays = async (req: Request, res: Response): Promise<void> => {
  try {
    const { year, countryCode } = req.params;
    
    const yearNum = parseInt(year);
    
    if (isNaN(yearNum)) {
      res.status(400).json({ error: 'Invalid year' });
      return;
    }

    const holidays = await getPublicHolidays(yearNum, countryCode);
    res.json(holidays);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch holidays' });
  }
};

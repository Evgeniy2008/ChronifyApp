import axios from 'axios';
import { IHoliday } from '../types/index.js';

const HOLIDAYS_API_BASE = 'https://date.nager.at/api/v3';

export const getPublicHolidays = async (
  year: number,
  countryCode: string
): Promise<IHoliday[]> => {
  try {
    const response = await axios.get(
      `${HOLIDAYS_API_BASE}/PublicHolidays/${year}/${countryCode}`
    );
    
    return response.data.map((holiday: any) => ({
      name: holiday.name,
      localName: holiday.localName,
      date: holiday.date,
      countryCode: holiday.countryCode
    }));
  } catch (error) {
    console.error('Error fetching holidays:', error);
    return [];
  }
};

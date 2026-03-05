import { useState, useEffect } from 'react';
import { Holiday } from '../types';
import { holidaysApi } from '../api';

export const useHolidays = (year: number, countryCode: string = 'UA') => {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        const data = await holidaysApi.getByYear(year, countryCode);
        setHolidays(data);
      } catch (error) {
        console.error('Failed to fetch holidays:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHolidays();
  }, [year, countryCode]);

  return { holidays, loading };
};

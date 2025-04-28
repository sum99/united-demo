import request from 'gac/src/services/request';
import moment from 'moment';

export function generateUniqueId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export async function getUserCountry() {
  try {
    const response = await fetch('https://ipinfo.io/json', {
      cache: 'force-cache',
    });
    return await response.json();
  } catch (error) {
    console.error('Error fetching the country data:', error);
  }
}

export async function getCurrencies() {
  return request({
    path: 'currency',
    method: 'GET',
  })
    .then(((response) => (response.data.data)));
}

export function getCountryCurrency(code: string) {
  const currencies = [
    { id: 'USD', country: 'US', index: 1 },
    { id: 'EUR', country: 'EU', index: 2 },
    { id: 'GBP', country: 'GB', index: 3 },
    { id: 'INR', country: 'IN', index: 4 },
    { id: 'JPY', country: 'JP', index: 5 },
    { id: 'CNY', country: 'CN', index: 121 },
  ];

  return currencies.find((currency) => currency.country === code) ?? currencies[0];
}

export const shouldDisableDate = (date) => {
  const today = new Date();
  const selectedDate = new Date(date);
  const diffTime = Math.abs(selectedDate - today);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= 2; // Disable the next 3 days (0, 1, 2)
};

export function convertMinutes(minutes) {
  const duration = moment.duration(minutes, 'minutes');
  const hours = Math.floor(duration.asHours());
  const mins = duration.minutes();
  return `${hours} hrs and ${mins} mins`;
}

export function isServiceAdded(journeys:any) {
  for (const journey of journeys) {
    if (journey.stops && journey.stops.arrival && Array.isArray(journey.stops.arrival.services)) {
      if (journey.stops.arrival.services.length > 0) {
        return true;
      }
    }
    if (journey.stops && journey.stops.departure && Array.isArray(journey.stops.departure.services)) {
      if (journey.stops.departure.services.length > 0) {
        return true;
      }
    }
  }
  // If no services are found, return false
  return false;
}

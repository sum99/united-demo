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
    // { id: 'MXN', country: 'MX', index: 6 },
    // { id: 'BRL', country: 'BR', index: 7 },
    // { id: 'DOP', country: 'DO', index: 8 },
    // { id: 'PAB', country: 'PA', index: 9 },
    // { id: 'COP', country: 'CO', index: 10 },
    // { id: 'PEN', country: 'PE', index: 11 },
    // { id: 'CAD', country: 'CA', index: 12 },
    // { id: 'AED', country: 'AE', index: 13 },
    // { id: 'AFN', country: 'AF', index: 14 },
    // { id: 'ALL', country: 'AL', index: 15 },
    // { id: 'AMD', country: 'AM', index: 16 },
    // { id: 'ARS', country: 'AR', index: 17 },
    // { id: 'AUD', country: 'AU', index: 18 },
    // { id: 'AZN', country: 'AZ', index: 19 },
    // { id: 'BAM', country: 'BA', index: 20 },
    // { id: 'BDT', country: 'BD', index: 21 },
    // { id: 'BGN', country: 'BG', index: 22 },
    // { id: 'BHD', country: 'BH', index: 23 },
    // { id: 'BIF', country: 'BI', index: 24 },
    // { id: 'BND', country: 'BN', index: 25 },
    // { id: 'BOB', country: 'BO', index: 26 },
    // { id: 'BWP', country: 'BW', index: 27 },
    // { id: 'BYN', country: 'BY', index: 28 },
    // { id: 'BZD', country: 'BZ', index: 29 },
    // { id: 'CDF', country: 'CD', index: 30 },
    // { id: 'CHF', country: 'CH', index: 31 },
    // { id: 'CLP', country: 'CL', index: 32 },
    // { id: 'CNY', country: 'CN', index: 33 },
    // { id: 'CRC', country: 'CR', index: 34 },
    // { id: 'CVE', country: 'CV', index: 35 },
    // { id: 'CZK', country: 'CZ', index: 36 },
    // { id: 'DJF', country: 'DJ', index: 37 },
    // { id: 'DKK', country: 'DK', index: 38 },
    // { id: 'DZD', country: 'DZ', index: 39 },
    // { id: 'EEK', country: 'EE', index: 40 },
    // { id: 'EGP', country: 'EG', index: 41 },
    // { id: 'ERN', country: 'ER', index: 42 },
    // { id: 'ETB', country: 'ET', index: 43 },
    // { id: 'GEL', country: 'GE', index: 44 },
    // { id: 'GHS', country: 'GH', index: 45 },
    // { id: 'GNF', country: 'GN', index: 46 },
    // { id: 'GTQ', country: 'GT', index: 47 },
    // { id: 'HKD', country: 'HK', index: 48 },
    // { id: 'HNL', country: 'HN', index: 49 },
    // { id: 'HRK', country: 'HR', index: 50 },
    // { id: 'HUF', country: 'HU', index: 51 },
    // { id: 'IDR', country: 'ID', index: 52 },
    // { id: 'ILS', country: 'IL', index: 53 },
    // { id: 'IQD', country: 'IQ', index: 54 },
    // { id: 'IRR', country: 'IR', index: 55 },
    // { id: 'ISK', country: 'IS', index: 56 },
    // { id: 'JMD', country: 'JM', index: 57 },
    // { id: 'JOD', country: 'JO', index: 58 },
    // { id: 'KES', country: 'KE', index: 59 },
    // { id: 'KHR', country: 'KH', index: 60 },
    // { id: 'KMF', country: 'KM', index: 61 },
    // { id: 'KRW', country: 'KR', index: 62 },
    // { id: 'KWD', country: 'KW', index: 63 },
    // { id: 'KZT', country: 'KZ', index: 64 },
    // { id: 'LBP', country: 'LB', index: 65 },
    // { id: 'LKR', country: 'LK', index: 66 },
    // { id: 'LTL', country: 'LT', index: 67 },
    // { id: 'LVL', country: 'LV', index: 68 },
    // { id: 'LYD', country: 'LY', index: 69 },
    // { id: 'MAD', country: 'MA', index: 70 },
    // { id: 'MDL', country: 'MD', index: 71 },
    // { id: 'MGA', country: 'MG', index: 72 },
    // { id: 'MKD', country: 'MK', index: 73 },
    // { id: 'MMK', country: 'MM', index: 74 },
    // { id: 'MOP', country: 'MO', index: 75 },
    // { id: 'MUR', country: 'MU', index: 76 },
    // { id: 'MYR', country: 'MY', index: 77 },
    // { id: 'MZN', country: 'MZ', index: 78 },
    // { id: 'NAD', country: 'NA', index: 79 },
    // { id: 'NGN', country: 'NG', index: 80 },
    // { id: 'NIO', country: 'NI', index: 81 },
    // { id: 'NOK', country: 'NO', index: 82 },
    // { id: 'NPR', country: 'NP', index: 83 },
    // { id: 'NZD', country: 'NZ', index: 84 },
    // { id: 'OMR', country: 'OM', index: 85 },
    // { id: 'PHP', country: 'PH', index: 86 },
    // { id: 'PKR', country: 'PK', index: 87 },
    // { id: 'PLN', country: 'PL', index: 88 },
    // { id: 'PYG', country: 'PY', index: 89 },
    // { id: 'QAR', country: 'QA', index: 90 },
    // { id: 'RON', country: 'RO', index: 91 },
    // { id: 'RSD', country: 'RS', index: 92 },
    // { id: 'RUB', country: 'RU', index: 93 },
    // { id: 'RWF', country: 'RW', index: 94 },
    // { id: 'SAR', country: 'SA', index: 95 },
    // { id: 'SDG', country: 'SD', index: 96 },
    // { id: 'SEK', country: 'SE', index: 97 },
    // { id: 'SGD', country: 'SG', index: 98 },
    // { id: 'SOS', country: 'SO', index: 99 },
    // { id: 'SYP', country: 'SY', index: 100 },
    // { id: 'THB', country: 'TH', index: 101 },
    // { id: 'TND', country: 'TN', index: 102 },
    // { id: 'TOP', country: 'TO', index: 103 },
    // { id: 'TRY', country: 'TR', index: 104 },
    // { id: 'TTD', country: 'TT', index: 105 },
    // { id: 'TWD', country: 'TW', index: 106 },
    // { id: 'TZS', country: 'TZ', index: 107 },
    // { id: 'UAH', country: 'UA', index: 108 },
    // { id: 'UGX', country: 'UG', index: 109 },
    // { id: 'UYU', country: 'UY', index: 110 },
    // { id: 'UZS', country: 'UZ', index: 111 },
    // { id: 'VEF', country: 'VE', index: 112 },
    // { id: 'VND', country: 'VN', index: 113 },
    // { id: 'XAF', country: 'XA', index: 114 },
    // { id: 'XOF', country: 'XO', index: 115 },
    // { id: 'YER', country: 'YE', index: 116 },
    // { id: 'ZAR', country: 'ZA', index: 117 },
    // { id: 'ZMK', country: 'ZM', index: 118 },
    // { id: 'ZWL', country: 'ZW', index: 119 },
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

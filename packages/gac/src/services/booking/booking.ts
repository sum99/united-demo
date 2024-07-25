import request from 'gac/src/services/request';
import camelcaseKeys from 'camelcase-keys';
import moment from 'moment';

export default function getFlightStats(flight, departure) {
  const params = {
    flight,
    departure,
  };
  return request({
    method: 'GET',
    path: 'flight-stats',
    data: params,
    requestType: 'param',
  })
    .then((response) => response.data.data);
}

export const getTerminalServices = (terminalId: number) => {
  const params = {
    limit: 100,
    sort: 'desc',
  };
  return request({
    path: `terminals/${terminalId}/services`,
    data: params,
  })
    .then((response) => [...new Map((camelcaseKeys(response.data.data, { deep: true }))
      .map((obj) => [obj.serviceId, obj])).values()]);
};

export async function getJourney(id: number | null = null) {
  return {
    journeys: [{
      adult: 1,
      child: 0,
      infant: 0,
      bagLarge: 0,
      bagMedium: 0,
      bagSmall: 0,
    }],
  } as any;
}

export const isConnection = (firstFlightDetails, secondFlightDetails) => {
  const current = moment(firstFlightDetails.arrivalDate);
  const next = moment(secondFlightDetails.departureDate);
  const duration = moment.duration(next.diff(current));
  const hours = duration.asHours();

  return hours < 6 && hours > 0 && firstFlightDetails.arrivalAirport.id === secondFlightDetails.departureAirport.id;
};

export function getRate(data: any) {
  return request({
    method: 'POST',
    path: 'bookings/rate',
    requestType: 'json',
    data,
  })
    .then((a) => a)
    .finally(() => true);
}

export function getBooking(id: number) {
  return request({
    method: 'GET',
    path: `bookings/${id}`,
    requestType: 'json',
  })
    .then((a) => a.data.data)
    .finally(() => true);
}

export function clearCart() {
  localStorage.removeItem('journeys');
  localStorage.removeItem('bookingId');
  localStorage.removeItem('booker');
}

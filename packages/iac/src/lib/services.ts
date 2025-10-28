import request from 'gac/src/services/request';
import { getCountryCurrency, getUserCountry } from '@/services/helper';
import { BookingServiceType } from '@/types/booking';

export const coreServices = [
  {
    title: 'Meet & Assist',
    imageUrl: '/service_image/meet_&_assist.jpg',
    description: 'Our concierge greeters will help create a stress-free airport experience with expedited assistance from curbside to gate and back. Available at 1000+ airports worldwide.',
  },
  {
    title: 'Porter Service',
    imageUrl: '/service_image/porter_service.jpg',
    description: 'By far the easiest way of getting your baggage either to check-in or from baggage reclaim to your vehicle. Our baggage porters will help carry your bags, alongside our concierge greeters for a truly seamless airport experience. This service can be booked as an add-on to your VIP Greeter Service.',
  },
  {
    title: 'Lounge Access',
    imageUrl: '/service_image/lounge_access.jpg',
    description: 'Regardless of what cabin you are travelling in, we can arrange for access to a lounge for you to relax in while you wait for your flight. This is the perfect way to escape the often-hectic terminal environment.',
  },
  {
    title: 'Car Transfer',
    imageUrl: '/service_image/car_transfer.jpg',
    description: 'We can arrange both inter-terminal transfers as well as private transportation to and from city centres with our wide-ranging choice of executive cars.',
  },
];

export const featuredServices = [
  {
    title: 'Fast Track',
    imageUrl: '/service_image/fast_track.jpg',
    description: 'Sail through security or immigration and enjoy a smoother path with our Fast Track Vouchers, guaranteeing you access to an exclusive lane through security or immigration. Pre-book today and get your journey off to a great start.\n\nFast-track security\nPremium security experience\nA dedicated security lane\nA queue-free, stress-free gateway to shops, restaurants and lounges\n\nFast-track immigration\nAn exclusive lane, dedicated to you\nLimited number of vouchers available each hour, to ensure a truly fast track experience\nAvailable to passengers of all airlines and cabins\nGet through the border faster so you can continue on to your onward journey',
  },
  {
    title: 'Baggage Protection',
    imageUrl: '/service_image/baggage_protection.jpg',
    description: 'Protect your bags for EVERY flight, on EVERY airline, everywhere in the world. We will track and expedite the return of airline delayed baggage for the first 96 hours from when the destination flight lands. Passengers will receive automatic updates every time there is any change to the status of their mishandled bag. If we fail to locate the misplaced luggage within 96 hours (4 days), we will pay $1,000 USD as our Satisfaction Guarantee.',
  },
  {
    title: 'Baggage Wrap',
    imageUrl: '/service_image/baggage_wrap.jpg',
    description: 'The baggage wrapping service wraps your important suitcases and other checked baggage with a special film that will:\n- Prolong the life of your suitcase, thus reducing expenses.\n- Ensure that your new luggage remains in pristine condition.\n- Stop overloaded luggage from breaking open.\n- Seal previously damaged luggage for temporary use.\n- Protect your luggage from staining, mishandling, weather including rain and snow, damage in transit, and day-to-day wear and tear.\n- Deter potential thieves.',
  },
  {
    title: 'Meeting and Conference Rooms',
    imageUrl: '/service_image/meeting_and_conference_rooms.jpg',
    description: 'If you are flying in on business and require a room to hold a meeting in, then our concierge team can arrange this for you. Whatever your room size requirement, let our team members assist you with your reservation. For a quotation, please do not hesitate to contact us.',
  },
  {
    title: 'Airport by Invitation',
    imageUrl: '/service_image/airport_by_invitation.jpg',
    description: 'Our Airport by Invitation (ABI) is our most exclusive, premium service offered at over 100 airports worldwide. The ABI service caters to VIP travelers on commercial flights by providing exclusive access to private terminals, ensuring travelers avoid the chaos of the commercial terminals. With media discretion guaranteed, this is the only way to ensure complete privacy prior to your flight.',
  },
];

export const ancillaryServices = [
  {
    title: 'Tax Reclaim',
    imageUrl: '/service_image/tax_reclaim.jpg',
    description: 'A great shopping experience does not end when a shopper leaves the store; it ends at the airport when the shopper completes all administrative tasks, including their tax refund. We can process travelers’ tax refunds quickly and efficiently, while at the same time eliminating the stress and hassle associated with modern air travel. Let one of our concierge greeters assist you every step of the way.',
  },
  {
    title: 'Electric Buggy',
    imageUrl: '/service_image/electric_buggy.jpg',
    description: 'Introducing our Electric Buggy Service by Global Airport Concierge, offering a convenient and comfortable way to navigate airports. Our electric buggies provide effortless mobility, allowing you to cover longer distances without walking. With professional drivers guiding you to your gate or desired location, personalized assistance is guaranteed. Wheelchair and stroller-friendly, our buggies ensure accessibility for all passengers. Please note that the Electric Buggy Service is subject to availability. We recommend pre-booking through our online platform or customer service team. Experience a stress-free airport journey with Global Airport Concierge\'s Electric Buggy Service.',
  },
  {
    title: 'Baggage Delivery',
    imageUrl: '/service_image/baggage_delivery.jpg',
    description: 'We can arrange an airport courier service for you to ensure that your items arrive at their appropriate destination both promptly and safely. For more information or to book this service please do not hesitate to contact us.',
  },
  {
    title: 'Shopper Service',
    imageUrl: '/service_image/shopper_service.jpg',
    description: 'All our concierge greeters are terminal experts. Whether you need assistance in finding a particular type of shop or want something purchased for you while you unwind in the lounge, we can arrange this for you with our exclusive personal shopper service. For more information or to book this service please do not hesitate to contact us.',
  },
  {
    title: 'Hotel Bookings',
    imageUrl: '/service_image/hotel_bookings.jpg',
    description: 'Global Airport Concierge, in partnership with Zen Hotels, offers a seamless hotel booking service with a focus on airport hotels. Travelers can effortlessly book accommodations through Global Airport Concierge, gaining access to a wide range of high-quality airport hotels worldwide. The collaboration ensures a convenient and tailored experience for travelers in need of comfortable stays near airports.\nWith a user-friendly platform and dedicated customer support, Global Airport Concierge and Zen Hotels make it easy for travelers to manage their entire airport journey, from arrival to departure. Trust in their expertise to find and book the perfect airport hotel, enhancing your overall travel experience.',
  },
  {
    title: 'Special Requests',
    imageUrl: '/service_image/special_requests.jpg',
    description: 'Our service is fully customizable, and our concierge greeters are there to help you with anything you may need – from surprise gifts and last-minute purchases to various travel services. We can arrange for a number of items including but not limited to flowers, chocolates, phone chargers, newspapers, sim cards, coffee and more. Whether you wish to book a buggy to take you through the terminal, a spa treatment, or a table in an exclusive airport restaurant, let our team know and we can ensure you enjoy a truly special airport experience!',
  },
  {
    title: 'CIBT Visa',
    imageUrl: '/service_image/cibt_visa.jpg',
    description: 'Global Airport Concierge partner CIBT visas is one of the world’s leading global travel visa services. Offering travelers an unrivaled capability to obtain business and other travel visas. Whether you’re a business or an individual, tap into over 1,600 expert immigration and visa professionals that utilize industry-leading technology to always ensure that you will always have the correct legal documents required for your travel. A Fast, Easy, and Secure Service that operates with strict adherence to complex global and national legislation and regulations in addition to the securing and safeguarding of your personal data. Global Airport Concierge is pleased to introduce them as our preferred partner for your visa needs.',
  },

  {
    title: 'United Signature Service',
    imageUrl: '/service_image/united_signature_service.jpg',
    description: 'provided by Global Airport Concierge, lets you hire a concierge to help you at the airport. Whenever you are flying United. Our concierges take care of all your travel details so you can focus on enjoying your trip. ',
  },
];

const services = [
  {
    id: 1,
    imageUrl: '/service_image/meet_&_assist.jpg',
  },
  {
    id: 2,
    imageUrl: '/service_image/porter_service.jpg',
  },
  {
    id: 3,
    imageUrl: '',
  },
  {
    id: 4,
    imageUrl: '/service_image/lounge_access.jpg',
  },
  {
    id: 5,
    imageUrl: '/service_image/tax_reclaim.jpg',
  },
  {
    id: 6,
    imageUrl: '/service_image/car_transfer.jpg',
  },
  {
    id: 7,
    imageUrl: '',
  },
  {
    id: 8,
    imageUrl: '/service_image/shopper_service.jpg',
  },
  {
    id: 9,
    imageUrl: '',
  },
  {
    id: 10,
    imageUrl: '',
  },
  {
    id: 11,
    imageUrl: '',
  },
  {
    id: 12,
    imageUrl: '',
  },
  {
    id: 13,
    imageUrl: '',
  },
  {
    id: 14,
    imageUrl: '/service_image/baggage_protection.jpg',
  },
  {
    id: 15,
    imageUrl: '',
  },
  {
    id: 16,
    imageUrl: '/service_image/baggage_protection.jpg',
  },
  {
    id: 17,
    imageUrl: '/service_image/airport_by_invitation.jpg',
  },
  {
    id: 18,
    imageUrl: '',
  },
  {
    id: 19,
    imageUrl: '/service_image/airport_by_invitation.jpg',
  },
  {
    id: 20,
    imageUrl: '',
  },
  {
    id: 21,
    imageUrl: '',
  },
  {
    id: 22,
    imageUrl: '/service_image/meet_&_assist.jpg',
  },
  {
    id: 23,
    imageUrl: '/service_image/porter_service.jpg',
  },
  {
    id: 24,
    imageUrl: '',
  },
  {
    id: 25,
    imageUrl: '/service_image/lounge_access.jpg',
  },
  {
    id: 26,
    imageUrl: '/service_image/tax_reclaim.jpg',
  },
  {
    id: 27,
    imageUrl: '/service_image/car_transfer.jpg',
  },
  {
    id: 28,
    imageUrl: '',
  },
  {
    id: 29,
    imageUrl: '/service_image/shopper_service.jpg',
  },
  {
    id: 30,
    imageUrl: '',
  },
  {
    id: 31,
    imageUrl: '',
  },
  {
    id: 32,
    imageUrl: '',
  },
  {
    id: 33,
    imageUrl: '',
  },
  {
    id: 34,
    imageUrl: '/service_image/baggage_protection.jpg',
  },
  {
    id: 35,
    imageUrl: '/service_image/airport_by_invitation.jpg',
  },
  {
    id: 84,
    imageUrl: '/service_image/electric_buggy.jpg',
  },
];

export default function allService() {
  return [...coreServices, ...ancillaryServices, ...featuredServices];
}

export function getServiceImage(service: any) {
  const name = (service.serviceName.replace(/\s+/g, '_').toLowerCase());
  return `/service_image/${name}.jpg`;
}

export async function getRate(terminalId: number, servicesList: BookingServiceType[], currencyId: number | null = null) {
  if (!currencyId) {
    // eslint-disable-next-line no-param-reassign
    currencyId = await getUserCountry()
      .then((a) => getCountryCurrency(a.country)?.index ?? 1);
  }

  const data = {
    currencyId,
    companyId: 99,
    services: servicesList ?? [],
  };

  return request({
    path: `terminals/${terminalId}/services/rates`,
    data,
    method: 'POST',
    requestType: 'json',
  })
    .then((a) => a.data.data);
}

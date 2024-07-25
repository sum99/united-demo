import { CurrencyType } from '@/types/rate';
import { AirportType, TerminalType } from '@/types/flight';

export interface ValidationType {
    test: number;
}

export interface LocationTotalType {
    value: string;
    addHrsCharge: number;
    surcharge: number;
}

export interface ContactPointType {
    name: string;
    contact: string;
}

export interface PassengersType {
}

export interface VariableType {
    id: number;
    name: string;
    key: string;
    value: string;
    servicesId: number;
    deletedAt: null;
}

export interface FieldType {
    id: number;
    type: Type;
    name: string;
    label: string;
    value: number | string;
    validationDefault: string;
    validationHidden: null | string;
    servicesId: number;
    deletedAt: null;
    validation: ValidationType;
}

export interface ServiceType {
    id: number;
    serviceName: string;
    image: null;
    variables: VariableType[];
    fields: FieldType[];
}

interface BookingServiceType {
    id: number;
    value: number;
    surcharge: number;
    totalTenantDiscounts: number;
    fields: [FieldType];
    serviceName: string;
    image: { url: string };
    variables: VariableType[];
    addHrsCharge: number;
}

export interface ArrivalType {
    connection: boolean;
    date: Date;
    terminalId: number;
    terminal: TerminalType;
    airport: AirportType;
    contactPoint: ContactPointType;
    specialNotes: string;
    services: BookingServiceType[];
    cost: number;
    locationTotal: LocationTotalType;
    airportId: number;
    meetingDate: Date;
}

export interface StopsType {
    departure: ArrivalType;
    arrival: ArrivalType;
}

export interface JourneyType {
    ref: string;
    flightDetails: any;
    flight: string;
    flightDuration: string;
    adult: number;
    child: number;
    infant: number;
    bagSmall: number;
    bagMedium: number;
    bagLarge: number;
    passengers: PassengersType;
    stops: StopsType;
}

export interface BookingType {
    refNo: string;
    website: string;
    bookerId: number;
    companyId: number;
    currency: CurrencyType | string;
    currencyId: number;
    journeys: JourneyType[];
}

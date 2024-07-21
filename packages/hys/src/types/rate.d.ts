export interface CurrencyType {
    id: number;
    symbol: string;
    name: string;
    symbolNative: string;
    decimalDigits: number;
    rounding: number;
    code: string;
    namePlural: string;
    multiplier: number;
}

export interface LocationDataType {
    arrival: {
        id: null;
        value: number;
        addHrsCharge: number;
        surcharge: number;
    };
    departure: {
        id: null;
        value: number;
        addHrsCharge: number;
        surcharge: number;
    };
}

export interface BillingType {
    id: null;
    status: number;
    totalDiscount: number;
    addHrsCharge: number;
    surcharge: number;
    totalBookingCost: number;
    grandTotal: number;
    totalTenantDiscounts: number;
    totalPaid: number;
    paymentHistory: any[];
    tenantDiscounts: any[];
}

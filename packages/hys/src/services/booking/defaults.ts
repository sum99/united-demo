import { BillingType, CurrencyType, LocationDataType } from '@/types/rate';

export const rateDefault: { currency: CurrencyType, locationTotalData: LocationDataType[], billing: BillingType } = {
  currency: {
    id: 1,
    symbol: '$',
    name: 'US Dollar',
    symbolNative: '$',
    decimalDigits: 2,
    rounding: 0,
    code: 'USD',
    namePlural: 'US dollars',
    multiplier: 1,
  },
  locationTotalData: [
    {
      arrival: {
        id: null,
        value: 0,
        addHrsCharge: 0,
        surcharge: 0,
      },
      departure: {
        id: null,
        value: 0,
        addHrsCharge: 0,
        surcharge: 0,
      },
    },
  ],
  billing: {
    id: null,
    totalDiscount: 0,
    addHrsCharge: 0.00,
    surcharge: 0.00,
    totalBookingCost: 0.00,
    grandTotal: 0.00,
    totalTenantDiscounts: 0,
    totalPaid: 0.00,
    paymentHistory: [],
    status: 0,
    tenantDiscounts: [],
  },
};

const defaults = { rateDefault };
export default defaults;

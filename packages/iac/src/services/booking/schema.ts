import * as Yup from 'yup';
import { ServiceType } from '@/types/booking';

const flightSchema = Yup.object().shape({
  flight: Yup.string()
    .required()
    .matches(/(?<![\dA-Z])(?!\d{2})([A-Z\d]{2})\s?(\d{1,4})(?!\d)/, 'Invalid flight format'),
  adult: Yup.number()
    .nullable()
    .max(100)
    .min(1)
    .nonNullable(),
  child: Yup.number()
    .nullable()
    .max(100)
    .min(0)
    .nonNullable(),
  infant: Yup.number()
    .nullable()
    .max(100)
    .min(0)
    .nonNullable(),
  bagSmall: Yup.number()
    .nullable()
    .max(20)
    .min(0)
    .nonNullable(),
  bagMedium: Yup.number()
    .nullable()
    .max(20)
    .min(0)
    .nonNullable(),
  bagLarge: Yup.number()
    .nullable()
    .max(20)
    .min(0)
    .nonNullable(),
});

const stopsSchema = Yup.object().shape({
  departure: Yup.object().shape({
    connection: Yup.boolean().nullable(),
    date: Yup.date().required(),
    meetingDate: Yup.date().required(),
    specialNotes: Yup.string().optional(),
    terminalId: Yup.number().required(),
    services: Yup.array().of(
      Yup.object().shape({
        id: Yup.string().required(),
        fields: Yup.array().of(
          Yup.object().shape({
            name: Yup.string().required(),
            value: Yup.mixed().required(),
          }),
        ),
      }),
    ),
  }),
  arrival: Yup.object().shape({
    connection: Yup.boolean().nullable(),
    date: Yup.date().required(),
    meetingDate: Yup.date(),
    specialNotes: Yup.string().optional(),
    terminalId: Yup.string().required(),
    services: Yup.array().of(
      Yup.object().shape({
        id: Yup.string().required(),
        fields: Yup.array().of(
          Yup.object().shape({
            name: Yup.string().required(),
            value: Yup.mixed().required(),
          }),
        ),
      }),
    ),
  }),
});

const bookingSchema = Yup.object({
  refNo: Yup.string(),
  bookerId: Yup.number(),
  companyId: Yup.number(),
  comments: Yup.string().nullable().max(10000),
  website: Yup.string().nullable().max(255),
  journeys: Yup.array()
    .required()
    .of(
      flightSchema.concat(
        Yup.object().shape({
          passengers: Yup.object().shape({
            adult: Yup.array().of(
              Yup.object().shape({
                lead: Yup.boolean(),
                firstName: Yup.string().required('First Name is required'),
                lastName: Yup.string().required('Last Name is required'),
                pnr: Yup.string()
                  .required('PNR is required')
                  .matches(/^[A-Z0-9]{5,7}$/, { message: 'Invalid PNR' }),
                classType: Yup.string().required(),
                nameSign: Yup.string().required('Sign is required'),
                phoneNumber: Yup.string()
                  .min(10, 'too short')
                  .max(15, 'too long')
                  .required('Phone Number is required'),
              }),
            ),
            child: Yup.array().of(
              Yup.object().shape({
                lead: Yup.boolean(),
                firstName: Yup.string().required('First Name is required'),
                lastName: Yup.string().required('Last Name is required'),
                pnr: Yup.string()
                  .required('PNR is required')
                  .matches(/^[A-Z0-9]{5,7}$/, { message: 'Invalid PNR' }),
                classType: Yup.string().required(),
                nameSign: Yup.string().required('Sign is required'),
                phoneNumber: Yup.string()
                  .min(10, 'too short')
                  .max(15, 'too long')
                  .required('Phone Number is required'),
              }),
            ),
            infant: Yup.array().of(
              Yup.object().shape({
                lead: Yup.boolean(),
                firstName: Yup.string().required('First Name is required'),
                lastName: Yup.string().required('Last Name is required'),
                pnr: Yup.string()
                  .required('PNR is required')
                  .matches(/^[A-Z0-9]{5,7}$/, { message: 'Invalid PNR' }),
                classType: Yup.string().required(),
                nameSign: Yup.string().required('Sign is required'),
                phoneNumber: Yup.string()
                  .min(10, 'too short')
                  .max(15, 'too long')
                  .required('Phone Number is required'),
              }),
            ),
          }),
          stops: stopsSchema.shape({
            departure: Yup.object().shape({
              contactPoint: Yup.lazy((v, { parent }) => Yup.object({
                id: Yup.mixed().nullable(),
                name: Yup.string().when({
                  is: () => !!parent.services?.length,
                  then: (s) => s.required('Name is required'),
                }),
                contact: Yup.string().when({
                  is: () => !!parent.services?.length,
                  then: (s) => s.required('Contact is required'),
                }),
              })),
            }),
            arrival: Yup.object().shape({
              contactPoint: Yup.lazy((v, { parent }) => Yup.object({
                id: Yup.mixed().nullable(),
                name: Yup.string().when({
                  is: () => !!parent.services?.length,
                  then: (s) => s.required('Name is required'),
                }),
                contact: Yup.string().when({
                  is: () => !!parent.services?.length,
                  then: (s) => s.required('Contact is required'),
                }),
              })),
            }),
          }),
        }),
      ),
    ),
});

export const bookingBasicSchema = Yup.object({
  refNo: Yup.string(),
  bookerId: Yup.number(),
  companyId: Yup.number(),
  comments: Yup.string().nullable().max(10000),
  website: Yup.string().nullable().max(255),
  journeys: Yup.array()
    .required()
    .of(
      flightSchema.concat(
        Yup.object().shape({
          stops: stopsSchema,
        }),
      ),
    ),
});
export default bookingSchema;

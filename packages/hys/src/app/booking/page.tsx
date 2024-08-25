'use client';

import React, { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import dynamic from 'next/dynamic';
import { Skeleton } from '@mui/material';
import {
  useParams, usePathname, useRouter, useSearchParams,
} from 'next/navigation';
import BookingForm from 'gac/src/components/elements/Booking/BookingForm';
import bookingSchema, { bookingBasicSchema } from 'gac/src/services/booking/schema';
import { getJourney } from '@/services/booking/booking';
import { generateUniqueId } from '@/services/helper';
import { JourneyType } from '@/types/booking';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';

export default function Page() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const methods = useForm({
    resolver: yupResolver(bookingSchema),
    defaultValues: async () => getJourney(),
  });
  const {
    watch, getValues, formState: { errors }, reset,
  } = methods;
  const {
    booker, loading, error, logout,
  } = useBooker();

  const onSubmit = async () => {
    const data = getValues();

    bookingBasicSchema
      .validate(data)
      .then(() => {
        let currentJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
        let newJourneys = data.journeys;
        if (data.journeys[0].stopType !== 'connection') {
          newJourneys = [data.journeys[0]];
        }
        newJourneys = newJourneys.map((currentNewJourney: JourneyType) => {
          // eslint-disable-next-line no-param-reassign
          currentNewJourney.ref = generateUniqueId();
          return currentNewJourney;
        });

        currentJourneys = [...currentJourneys, ...newJourneys];
        localStorage.setItem('journeys', JSON.stringify(currentJourneys));
        reset();
        router.push('/cart');
      })
      .catch((error) => {
        console.log(getValues(), error.errors);
      });
  };

  useEffect(() => {
    const subscription = watch(() => {
      bookingSchema
        .validate(getValues())
        .then((valid) => {
        })
        .catch((error) => {
          // console.log(getValues(), error.errors);
        });
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  useEffect(() => {
    if (!loading && !booker) {
      router.push(`login?redirect=${encodeURIComponent(`${pathname}?${searchParams.toString()}`)}`);
    }
  }, [booker, loading]);

  return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(() => {
            })}>
                <BookingForm handleSubmit={onSubmit}/>
            </form>
        </FormProvider>
  );
}

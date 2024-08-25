'use client';

import React, { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import dynamic from 'next/dynamic';
import bookingSchema, { bookingBasicSchema } from 'gac/src/services/booking/schema';
import { getJourney } from '@/services/booking/booking';
import { Skeleton } from '@mui/material';
import { useRouter } from 'next/navigation';
import { generateUniqueId } from '@/services/helper';
import { JourneyType } from '@/types/booking';
import BookingForm from 'gac/src/components/elements/Booking/BookingForm';

export default function Page() {
  const router = useRouter();
  const methods = useForm({
    resolver: yupResolver(bookingSchema),
    defaultValues: async () => getJourney(),
  });
  const {
    watch, getValues, formState: { errors }, reset,
  } = methods;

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

  return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(() => {
            })}>
                <BookingForm handleSubmit={onSubmit}/>
            </form>
        </FormProvider>
  );
}

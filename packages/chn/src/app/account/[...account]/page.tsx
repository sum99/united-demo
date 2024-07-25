'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import { Alert, Box, TextField } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import { translate } from '@/lib/i18n';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsLink from 'gac/src/components/elements/CsLink/CsLink';
import request from 'gac/src/services/request';
import { useParams, useSearchParams } from 'next/navigation';
import BookingList from 'gac/src/components/pages/booking/BookingList';

export default function Page() {
  const [errors, setErrors] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const param = useSearchParams();
  const {
    register, handleSubmit, reset, formState: { errors: formErrors },
  } = useForm();

  const onSubmit = (data: any) => {
    data.domain = process.env.NEXT_PUBLIC_URL;
    setErrors(null);
    setSuccess(null);

    setLoading(true);
    request({
      path: 'booker/auth',
      method: 'POST',
      requestType: 'json',
      data,
    })
      .then((a) => {
        reset();
        localStorage.setItem('booker-token', a.data.data.accessToken);
        setSuccess(a.message);
        window.location.href = param.get('redirect') ?? '/';
      })
      .catch((error) => {
        setErrors(error.message);
      })
      .finally(() => setLoading(false));
  };

  return (
        <>
            <Box sx={{
              height: '30vh',
              backgroundBlendMode: 'overlay',
              backgroundSize: 'cover',
              position: 'relative',
              width: '100%',
              backgroundImage: 'url("/sample/booking-details.png")',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              },
            }}>
                <Box sx={{
                  backgroundColor: '#02151BB2',
                  position: 'absolute',
                  top: 0,
                  height: '30vh',
                  width: '100%',
                }}>
                    <Header/>
                    <CsTypography size={'mediumLarge'} color={'white.main'} weight={'bold'} textAlign={'center'}
                                  component={'div'}>
                        LOGIN
                    </CsTypography>
                </Box>
            </Box>
            <Box sx={{
              padding: '6% 10% 0 10%',
              position: 'relative',
            }}>
                <BookingList/>
            </Box>
            <Footer mt={30}/>
        </>
  );
}

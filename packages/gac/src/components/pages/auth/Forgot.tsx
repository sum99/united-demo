'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { Alert, Box, TextField } from '@mui/material';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import { translate } from '@/lib/i18n';
import GButton from 'gac/src/components/elements/GButton/GButton';
import request from 'gac/src/services/request';
import { useSearchParams } from 'next/navigation';

export default function Forgot() {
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
      path: 'booker/auth/password/forgot',
      method: 'POST',
      requestType: 'json',
      data,
    })
      .then((a) => {
        reset();
        localStorage.setItem('booker-token', a.data.data.accessToken);
        setSuccess(a.message);
        if (param.get('redirect')) {
          setTimeout(() => {
            window.location.href = param.get('redirect');
          }, 3000);
        }
      })
      .catch((error) => {
        setErrors(error.message);
      })
      .finally(() => setLoading(false));
  };

  return (<form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={10} mt={5}>
            <Grid item md={6} textAlign={'left'}>
                <Grid container spacing={8}>
                    <Grid md={12} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('Email*')}</CsTypography>}
                            placeholder={translate('name@example.com')}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            {...register('email', { required: 'Email is required' })}
                        />
                    </Grid>

                </Grid>
                <Box my={10}>
                    {success ? <Alert color={'success'}><CsTypography>{success}</CsTypography></Alert> : null}
                    {typeof errors === 'string'
                      ? <Alert color={'error'}><CsTypography>{errors}</CsTypography></Alert> : null}
                </Box>

                <Box sx={{ display: 'flex' }}>
                    <GButton fullWidth type={'submit'} loading={loading}>
                        <CsTypography weight={'bold'} color={'white.main'}>
                            Reset
                        </CsTypography>
                    </GButton>
                </Box>
            </Grid>
            <Grid item md={6} textAlign={'left'}>
                <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
            </Grid>
        </Grid>
    </form>);
}

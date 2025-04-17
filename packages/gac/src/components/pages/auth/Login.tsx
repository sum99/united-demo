import Grid from '@mui/material/Grid';
import { Alert, Box, TextField } from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { translate } from '@/lib/i18n';
import CsLink from 'gac/src/components/elements/CsLink/CsLink';
import GButton from 'gac/src/components/elements/GButton/GButton';
import Image from 'next/image';
import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import request from 'gac/src/services/request';

export default function Login() {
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

  return <form onSubmit={handleSubmit(onSubmit)}>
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
                            error={!!formErrors.email}
                            helperText={formErrors.email ? formErrors.email.message : ''}
                        />
                    </Grid>
                    <Grid md={12} item>
                        <TextField
                            type="password"
                            variant="standard"
                            label={<CsTypography>{translate('Password*')}</CsTypography>}
                            placeholder={'****'}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            {...register('password', { required: 'Password is required' })}
                            error={!!formErrors.password}
                            helperText={formErrors.password ? formErrors.password.message : ''}
                        />
                    </Grid>
                </Grid>
                <Box textAlign='right' mt={2}>
                    <CsLink href={'/forgot'}>{translate("forgot_password")}</CsLink>
                </Box>
                <Box my={10}>
                    {success ? <Alert color={'success'}><CsTypography>{success}</CsTypography></Alert> : null}
                    {typeof errors === 'string'
                      ? <Alert color={'error'}><CsTypography>{errors}</CsTypography></Alert> : null}
                </Box>

                <Box sx={{ display: 'flex' }}>
                    <GButton fullWidth type={'submit'} loading={loading}>
                        <CsTypography weight={'bold'} color={'white.main'}>
                            Login
                        </CsTypography>
                    </GButton>
                </Box>
                <Box sx={{ textAlign: 'center', mt: 3 }}>
                    <CsTypography>Don't have an account?</CsTypography>
                    <CsLink href={'/register'}> <CsTypography>Register</CsTypography></CsLink>
                </Box>
            </Grid>
            <Grid item md={6} textAlign={'left'}>
                <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
            </Grid>
        </Grid>
    </form>;
}

import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { Alert, Box, TextField } from '@mui/material';
import Grid from '@mui/material/Grid';
import GButton from 'gac/src/components/elements/GButton/GButton';
import React, { useState } from 'react';
import request from 'gac/src/services/request';
import { translate } from '@/lib/i18n';
import CsLink from 'gac/src/components/elements/CsLink/CsLink';
import { FormProvider, useForm } from 'react-hook-form';

export default function Register(props: any) {
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const methods = useForm();
  const {
    handleSubmit, getValues, register, formState: { errors }, reset,
  } = methods;

  const onSubmit = () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    const data = getValues();

    return request({
      path: 'booker/register',
      method: 'POST',
      requestType: 'json',
      data,
    })
      .then((a) => {
        reset();
        if (props?.redirect) {
          window.location.href = props.redirect;
        }

        if (props?.saveLogins) {
          setSuccess(a.message);
        } else {
          localStorage.setItem('booker-token', a.data.data.accessToken);
        }
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally((a) => {
        setLoading(false);
        if (props?.handleDone) {
          props.handleDone(a);
        }
      });
  };

  return (
        <Box
            sx={{
              borderRadius: '10px!important',
              overflow: 'hidden',
            }}
        >

            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={8}>
                        <Grid md={12} item>
                            <TextField
                                {...register('firstName')}
                                variant="standard"
                                label={<CsTypography>{translate('First Name')}</CsTypography>}
                                placeholder={translate('John')}
                                color={'secondary'}
                                fullWidth
                                required
                                size={'medium'}
                                error={!!errors?.firstName}
                                helperText={errors?.firstName
                                  ? <CsTypography>{errors.firstName[0]}</CsTypography> : null}
                            />
                        </Grid>
                        <Grid md={12} item>
                            <TextField
                                variant="standard"
                                label={<CsTypography>{translate('Last Name')}</CsTypography>}
                                placeholder={translate('Smith')}
                                color={'secondary'}
                                fullWidth
                                required
                                size={'medium'}
                                error={!!errors?.lastName}
                                helperText={errors?.lastName
                                  ? <CsTypography>{errors.lastName[0]}</CsTypography> : null}
                                {...register('lastName')}
                            />
                        </Grid>
                        <Grid md={12} item>
                            <TextField
                                variant="standard"
                                label={<CsTypography>{translate('Phone Number')}</CsTypography>}
                                placeholder={translate('Enter Phone Number')}
                                color={'secondary'}
                                fullWidth
                                size={'medium'}
                                error={!!errors?.phone}
                                helperText={errors?.phone ? <CsTypography>{errors.phone}</CsTypography> : null}
                                {...register('phone')}
                            />
                        </Grid>
                        <Grid md={12} item>
                            <TextField
                                required
                                type={'email'}
                                variant="standard"
                                label={<CsTypography>{translate('Email')}</CsTypography>}
                                placeholder={translate('john@example.com')}
                                color={'secondary'}
                                fullWidth
                                size={'medium'}
                                error={!!errors?.email}
                                helperText={errors?.email ? <CsTypography>{errors.email}</CsTypography> : null}
                                {...register('email')}
                            />
                        </Grid>

                        {props?.saveLogins ? <>
                            <Grid md={12} item>
                                <TextField
                                    required
                                    type={'password'}
                                    variant="standard"
                                    label={<CsTypography>{translate('Password')}</CsTypography>}
                                    placeholder={'*****'}
                                    color={'secondary'}
                                    fullWidth
                                    size={'medium'}
                                    error={!!errors?.email}
                                    helperText={errors?.email ? <CsTypography>{errors.email}</CsTypography> : null}
                                    {...register('password')}
                                />
                            </Grid>
                            <Grid md={12} item>
                                <TextField
                                    required
                                    type={'password'}
                                    variant="standard"
                                    label={<CsTypography>{translate('Confirm Password')}</CsTypography>}
                                    placeholder={'*****'}
                                    color={'secondary'}
                                    fullWidth
                                    size={'medium'}
                                    error={!!errors?.email}
                                    helperText={errors?.email ? <CsTypography>{errors.email}</CsTypography> : null}
                                    {...register('password_confirmation')}
                                />
                            </Grid>
                        </> : null}
                        {props.fcc ? <>
                            <Grid md={12} item>
                                <TextField
                                    variant="standard"
                                    label={<CsTypography>{translate('FOUNDERSCARD Membership ID')}</CsTypography>}
                                    placeholder={translate('Smith')}
                                    color={'secondary'}
                                    fullWidth
                                    required
                                    size={'medium'}
                                    {...register('founderscard_membership_id')}
                                />
                            </Grid>
                            <Grid md={12} item>
                                <TextField
                                    variant="standard"
                                    label={<CsTypography>{translate('Travel Preferences')}</CsTypography>}
                                    placeholder={translate('Smith')}
                                    color={'secondary'}
                                    fullWidth
                                    required
                                    multiline
                                    rows={5}
                                    size={'medium'}
                                    {...register('travel_preferences')}
                                />
                            </Grid>
                        </> : null}
                    </Grid>
                    <Box my={7}>
                        {success ? <Alert color={'success'}><CsTypography>{success}</CsTypography></Alert> : null}
                        {error ? <Alert color={'error'}><CsTypography>{error}</CsTypography></Alert> : null}

                    </Box>
                    <Box sx={{ display: 'flex' }}>
                        <GButton fullWidth type={'submit'} loading={loading}>
                            <CsTypography weight={'bold'} color={'white.main'}>
                                {props?.saveLogins ? 'Register' : 'Add Booker Details'}
                            </CsTypography>
                        </GButton>
                    </Box>
                    <Box sx={{ textAlign: 'center', mt: 3 }}>
                        <CsTypography>Already have an account? </CsTypography>
                        <CsLink href={`/login?redirect=${props?.redirect ? encodeURIComponent(props.redirect) : ''}`}>
                            <CsTypography>Login</CsTypography></CsLink>

                        {!props?.saveLogins ? <>
                            <CsTypography style={{ marginLeft: 10 }}>Don't have an account?</CsTypography>
                            <CsLink
                                href={`/register?redirect=${props?.redirect ? encodeURIComponent(props.redirect) : ''}`}>
                                <CsTypography>Register now.</CsTypography></CsLink>
                        </> : null}
                    </Box>
                </form>
            </FormProvider>
        </Box>
  );
}

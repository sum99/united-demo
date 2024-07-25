import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { Alert, Box, TextField } from '@mui/material';
import Grid from '@mui/material/Grid';
import GButton from 'gac/src/components/elements/GButton/GButton';
import React, { useState } from 'react';
import request from 'gac/src/services/request';
import { translate } from '@/lib/i18n';
import CsLink from 'gac/src/components/elements/CsLink/CsLink';
import { FormProvider, useForm } from 'react-hook-form';

export default function GuestRegister(props: any) {
  const [error, setError] = useState<string|null>(null);
  const [success, setSuccess] = useState<string|null>(null);
  const [loading, setLoading] = useState<string|null>(false);

  const methods = useForm({
    defaultValues: props.booker ? {
      firstName: props.booker.forename,
      lastName: props.booker.surname,
      email: props.booker.email,
      phone: props.booker?.contacts?.find((item) => item.type === 'phone')?.value ?? '',
    } : {},
  });
  const {
    handleSubmit, getValues, register, formState: { errors }, reset,
  } = methods;

  const onSubmit = () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    const data = getValues();
    data.contacts = [{
      type: 'phone',
      value: data.phone,
    }];

    return request({
      path: props.booker ? `booker/${data.email}` : 'booker/register',
      method: props.booker ? 'PATCH' : 'POST',
      requestType: 'json',
      data,
    })
      .then((a) => {
        if (!props.booker) {
          localStorage.setItem('booker-token', a.data.data.accessToken);
        }
        setSuccess('Booker details updated!');

        if (props?.handleDone) {
          props.handleDone(a);
        }
      })
      .catch(() => {
        setError('Something went wrong, Try again!');
      })
      .finally((a) => {
        setLoading(false);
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
                    </Grid>
                    <Box my={7}>
                        {success ? <Alert color={'success'}><CsTypography>{success}</CsTypography></Alert> : null}
                        {error ? <Alert color={'error'}><CsTypography>{error}</CsTypography></Alert> : null}

                    </Box>
                    <Box sx={{ display: 'flex' }}>
                        <GButton fullWidth type={'submit'} loading={loading}>
                            <CsTypography weight={'bold'} color={'white.main'}>
                                {props.booker ? 'Update' : 'Add Booker Details'}
                            </CsTypography>
                        </GButton>
                    </Box>
                </form>
            </FormProvider>
        </Box>
  );
}

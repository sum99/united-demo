'use client';

import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import {
  Alert, Box, Container, Divider, Paper, TextField, Typography,
} from '@mui/material';
import Header from 'gac/src/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';
import request from 'gac/src/services/request';
import { useRouter } from 'next/navigation';
import GButton from 'gac/src/components/elements/GButton/GButton';

export default function AccountPage() {
  const router = useRouter();
  const {
    booker, loading,
  } = useBooker();
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm();

  const [loadingForm, setLoadingForm] = useState(false);
  const [errorsForm, setFormErrors] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const onSubmit = (data) => {
    const { currentPassword, newPassword, confirmPassword } = data;

    if (newPassword !== confirmPassword) {
      alert('New passwords do not match!');
    }

    setLoadingForm(true);
    setSuccessMessage(null);
    setFormErrors(null);

    request({
      path: 'booker/password/change',
      method: 'POST',
      requestType: 'json',
      data: {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      },
    })
      .then((a) => {
        setSuccessMessage(a.message);
        reset();
      })
      .catch((error) => {
        setFormErrors(error.message);
      })
      .finally(() => setLoadingForm(false));
  };

  const newPassword = watch('newPassword', '');

  if (loading) {
    return null;
  }

  if (!booker) {
    return router.push('/login');
  }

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
                        ACCOUNT
                    </CsTypography>
                </Box>
            </Box>
            <Box sx={{
              padding: '6% 10% 0 10%',
              position: 'relative',
            }}>
                <Container maxWidth="sm">
                    <Paper elevation={3} style={{ padding: 16, marginTop: 24 }}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <Typography variant="body1"><strong>Name:</strong> {booker.forename} {booker.surname}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="body1"><strong>Email:</strong> {booker.email}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="body1"><strong>Phone:</strong> {booker.contacts[0]?.value}</Typography>
                            </Grid>
                        </Grid>
                        <Divider style={{ margin: '16px 0' }} />
                        <Typography variant="h6" gutterBottom>
                            Change Password
                        </Typography>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={4}>
                                <Grid item xs={12}>
                                    <Controller
                                        name="currentPassword"
                                        control={control}
                                        defaultValue=""
                                        rules={{ required: 'Current password is required' }}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Current Password"
                                                type="password"
                                                fullWidth
                                                error={!!errors.currentPassword}
                                                helperText={errors.currentPassword ? errors.currentPassword.message : ''}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Controller
                                        name="newPassword"
                                        control={control}
                                        defaultValue=""
                                        rules={{ required: 'New password is required' }}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="New Password"
                                                type="password"
                                                fullWidth
                                                error={!!errors.newPassword}
                                                helperText={errors.newPassword ? errors.newPassword.message : ''}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Controller
                                        name="confirmPassword"
                                        control={control}
                                        defaultValue=""
                                        rules={{
                                          required: 'Confirm password is required',
                                          validate: (value) => value === newPassword || 'Passwords do not match',
                                        }}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                label="Confirm Password"
                                                type="password"
                                                fullWidth
                                                error={!!errors.confirmPassword}
                                                helperText={errors.confirmPassword ? errors.confirmPassword.message : ''}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    {errorsForm && <Alert icon={<></>} sx={{ my: 3 }} color={'error'}>{errorsForm}</Alert>}
                                    {successMessage && <Alert icon={<></>} sx={{ my: 3 }} color={'success'}>{successMessage}</Alert>}
                                    <GButton
                                        variant="contained"
                                        color="primary"
                                        type="submit"
                                        fullWidth
                                        loading={loadingForm}
                                    >
                                        Change Password
                                    </GButton>
                                </Grid>
                            </Grid>
                        </form>
                    </Paper>
                </Container>
            </Box>
            <Footer mt={30}/>
        </>
  );
}

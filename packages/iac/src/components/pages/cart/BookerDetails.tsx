import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import {
  Accordion as AccordionMui,
  AccordionDetails,
  AccordionSummary as AccordionSummaryMui,
  Alert,
  Box,
  TextField,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import CsBaseSelect from 'gac/src/components/elements/CsSelect/CsBaseSelect';
import GButton from 'gac/src/components/elements/GButton/GButton';
import React, { useEffect, useState } from 'react';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import request from 'gac/src/services/request';
import { translate } from '@/lib/i18n';

const Accordion = styled(AccordionMui)(({ theme }: { theme: Theme }) => ({
  backgroundColor: 'transparent',
  boxShadow: 'none',
  '&.Mui-expanded': {
    margin: '0!important',
  },
  '::before': {
    backgroundColor: 'transparent',
  },
}));
const AccordionSummary = styled(AccordionSummaryMui)(({ theme }: { theme: Theme }) => ({
  '& .MuiAccordionSummary-content': {
    display: 'block',
    margin: '0!important',
    '& .PassengerContent': {
      border: 'solid 2px',
      borderColor: 'transparent',
    },
  },
  '&.Mui-expanded': {
    margin: '0!important',
    minHeight: '3rem !important',
    '& .PassengerContent': {
      borderColor: theme.palette.secondary.main,
    },
  },
}));

export default function BookerDetails({
  onChange,
  booker,
}) {
  const [errors, setErrors] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bookerDetails, setBookerDetails] = useState({
    id: null,
    firstName: '',
    lastName: '',
    address1: '',
    address2: '',
    country: 1,
    city: '',
    state: '',
    zip: '',
    nameSign: '',
    phone: '',
    email: '',
  });

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;
    setBookerDetails((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const handleNew = () => {
    localStorage.removeItem('booker');
    setBookerDetails((prevState) => ({
      ...prevState,
      id: null,
    }));
  };

  const saveBooker = () => {
    setLoading(true);

    return request({
      method: bookerDetails.id ? 'PATCH' : 'POST',
      path: bookerDetails.id ? `users/${bookerDetails.id}` : 'users',
      requestType: 'json',
      data: bookerDetails,
    })
      .then((a) => {
        onChange(a.data.data);
        setErrors(null);
        setSuccess(a.data.message);
      })
      .catch((error) => {
        setSuccess(null);
        setErrors(error?.data?.message?.fields ?? error.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (booker?.id) {
      setBookerDetails({
        id: booker.id,
        firstName: booker.forename,
        email: booker.email,
        lastName: booker.surname,
        address1: '',
        address2: '',
        country: 1,
        city: '',
        state: '',
        zip: '',
        nameSign: '',
        phone: '',
      });
    }
  }, [booker]);

  return (
        <Accordion
            defaultExpanded
            sx={{
              borderRadius: '10px!important',
              overflow: 'hidden',
            }}
        >
            <AccordionSummary expandIcon={<ExpandCircleDownIcon color={'primary'}/>}>
                <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'}>
                    Your Details
                </CsTypography>
                <Box mb={2}/>
                <CsTypography weight={'bold'} size={'small'}>
                    Booker's details
                </CsTypography>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 5 }}>
                <Grid container spacing={8}>
                    <Grid md={12} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('First Name*')}</CsTypography>}
                            placeholder={translate('John')}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.firstName}
                            helperText={errors?.firstName ? <CsTypography>{errors.firstName[0]}</CsTypography> : null}
                            name="firstName"
                            value={bookerDetails.firstName}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid md={12} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('Last Name*')}</CsTypography>}
                            placeholder={translate('Smith')}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.lastName}
                            helperText={errors?.lastName ? <CsTypography>{errors.lastName[0]}</CsTypography> : null}
                            name="lastName"
                            value={bookerDetails.lastName}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid md={12} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('Address 1')}</CsTypography>}
                            placeholder={translate('Enter Address 1')}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.address1}
                            helperText={errors?.address1 ? <CsTypography>{errors.address1[0]}</CsTypography> : null}
                            name="address1"
                            value={bookerDetails.address1}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid md={12} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('Address 2')}</CsTypography>}
                            placeholder={translate('Enter Address 2')}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.address2}
                            helperText={errors?.address2 ? <CsTypography>{errors.address2[0]}</CsTypography> : null}
                            name="address2"
                            value={bookerDetails.address2}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid md={6} item>
                        <CsBaseSelect
                            value={bookerDetails.country}
                            variant="standard"
                            options={[
                              {
                                label: translate('United Kingdom'),
                                value: 1,
                              },
                              {
                                label: translate('China'),
                                value: 2,
                              },
                              {
                                label: translate('United States'),
                                value: 3,
                              },
                            ]}
                            error={!!errors?.country}
                            helperText={errors?.country ? <CsTypography>{errors.country[0]}</CsTypography> : null}
                            onChange={(e) => {
                              setBookerDetails((prevState) => ({
                                ...prevState,
                                country: e.target.value,
                              }));
                            }}
                        />
                    </Grid>
                    <Grid md={6} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('City')}</CsTypography>}
                            placeholder={translate('Enter City')}
                            inputProps={{ maxLength: 6 }}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.city}
                            helperText={errors?.city ? <CsTypography>{errors.city[0]}</CsTypography> : null}
                            name="city"
                            value={bookerDetails.city}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid md={6} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('State / County')}</CsTypography>}
                            placeholder={translate('Enter State / County')}
                            inputProps={{ maxLength: 6 }}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.state}
                            helperText={errors?.state ? <CsTypography>{errors.state[0]}</CsTypography> : null}
                            name="state"
                            value={bookerDetails.state}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid md={6} item>
                        <TextField
                            variant="standard"
                            label={<CsTypography>{translate('Postal Code / Zip')}</CsTypography>}
                            placeholder={translate('Enter Postal Code / Zip')}
                            inputProps={{ maxLength: 6 }}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.zip}
                            helperText={errors?.zip ? <CsTypography>{errors.zip[0]}</CsTypography> : null}
                            name="zip"
                            value={bookerDetails.zip}
                            onChange={handleChange}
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
                            helperText={errors?.phone ? <CsTypography>{errors.phone[0]}</CsTypography> : null}
                            name="phone"
                            value={bookerDetails.phone}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid md={12} item>
                        <TextField
                            type={'email'}
                            variant="standard"
                            label={<CsTypography>{translate('Email*')}</CsTypography>}
                            placeholder={translate('john@example.com')}
                            color={'secondary'}
                            fullWidth
                            size={'medium'}
                            error={!!errors?.email}
                            helperText={errors?.email ? <CsTypography>{errors.email[0]}</CsTypography> : null}
                            name="email"
                            value={bookerDetails.email}
                            onChange={handleChange}
                        />
                    </Grid>
                </Grid>
                <Box my={7}>
                    {success ? <Alert color={'success'}><CsTypography>{success}</CsTypography></Alert> : null}
                    {typeof errors === 'string'
                      ? <Alert color={'error'}><CsTypography>{errors}</CsTypography></Alert> : null}
                </Box>
                <Box sx={{ display: 'flex' }}>
                    {!!bookerDetails.id
                        && <GButton fullWidth onClick={handleNew} loading={loading} sx={{ mr: 2 }} color={'info'}>
                            <CsTypography weight={'bold'} color={'white.main'}>
                                New
                            </CsTypography>
                        </GButton>}
                    <GButton fullWidth onClick={saveBooker} loading={loading}>
                        <CsTypography weight={'bold'} color={'white.main'}>
                            {bookerDetails.id ? translate('Update') : translate('Save as a Booker')}
                        </CsTypography>
                    </GButton>
                </Box>
            </AccordionDetails>
        </Accordion>
  );
}

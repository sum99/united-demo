import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import CsTypography from '@/components/elements/CsTypography/CsTypography';
import {
  Accordion as AccordionMui,
  AccordionDetails,
  AccordionSummary as AccordionSummaryMui,
  Alert,
  Box,
  TextField,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import GButton from '@/components/elements/GButton/GButton';
import React, { useEffect, useState } from 'react';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import request from '@/services/request';
import { translate } from '@/lib/i18n';
import CsLink from '@/components/elements/CsLink/CsLink';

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
                <Box sx={{ textAlign: 'center', mt: 3 }}>
                    <CsTypography>Already have an account? </CsTypography>
                    <CsLink href={'/login'}> <CsTypography>Login</CsTypography></CsLink>
                </Box>
            </AccordionDetails>
        </Accordion>
  );
}

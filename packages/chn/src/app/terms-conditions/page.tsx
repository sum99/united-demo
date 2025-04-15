'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import { Box, Typography } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import { translate } from '@/lib/i18n';

export default function Booking() {
  return <>
        <Box sx={{
          height: '50vh',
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
              height: '50vh;',
              width: '100%',
            }}>
                <Header/>
                <CsTypography size={'giant'} color={'white.main'} weight={'bold'} textAlign={'center'}
                              component={'div'}>
                    Terms & Conditions
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{
          padding: '6% 10% 0 10%',
          position: 'relative',
        }}>

            <Box sx={{ padding: 2 }}>
                <Typography variant="h6" gutterBottom>
                    {translate("term.cancellation")}
                </Typography>
                <Typography paragraph>
                {translate("term.cancellation_disc")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.urgent_bookings")}
                </Typography>
                <Typography paragraph>
                {translate("term.urgent_bookings_disc")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.additional_hours")}
                </Typography>
                <Typography paragraph>
                {translate("term.additional_hours_disc")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.additonal_services")}
                </Typography>
                <Typography paragraph>
                {translate("term.additonal_services_disc_one")}
                </Typography>
                <Typography paragraph>
                {translate("term.additonal_services_disc_two")}
                </Typography>
                <Typography paragraph>
                {translate("term.additonal_services_disc_three")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.commission")}
                </Typography>
                <Typography paragraph>
                {translate("term.commission_disc")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.united_signature")}
                </Typography>
                <Typography paragraph>
                {translate("term.united_signature_disc")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.services_usa")}
                </Typography>
                <Typography paragraph>
                {translate("term.services_usa_disc_one")}
                </Typography>
                <Typography paragraph>
                {translate("term.services_usa_disc_two")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.connection_services")}
                </Typography>
                <Typography paragraph>
                {translate("term.connection_services_disc")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("term.rules_payment")}
                </Typography>
                <Typography paragraph>
                {translate("term.rules_payment_disc_one")}
                </Typography>
                <Typography paragraph>
                {translate("term.rules_payment_disc_two")}
                </Typography>
                <Typography paragraph>
                {translate("term.rules_payment_disc_three")}
                </Typography>
                <Typography paragraph>
                {translate("term.rules_payment_disc_four")}
                </Typography>
                <Typography paragraph>
                {translate("term.rules_payment_disc_five")}
                </Typography>
                <Typography paragraph>
                {translate("term.rules_payment_disc_six")}
                </Typography>
            </Box>
        </Box>
        <Footer mt={30}/>
    </>;
}

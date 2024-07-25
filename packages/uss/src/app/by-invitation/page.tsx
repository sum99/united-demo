'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import { Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';

export default function Booking() {
  return <>
        <Box sx={{
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'relative',
          width: '100%',
        }}>
            <Header/>
        </Box>
        <Box sx={{
          padding: '30px 10% 30px 10%',
          position: 'relative',
          minHeight: '79vh',
        }}>
            <Grid container spacing={10}>
                <Grid item md={12} textAlign={'left'}>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        Introducing our most exclusive service, ‘Airport By Invitation’.
                    </CsTypography>
                    <Box mb={10}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        Our Airport by Invitation (ABI) is a premium service offered at over 100 airports worldwide. The
                        ABI service caters to VIP travelers on commercial flights by providing exclusive access to
                        private terminals, ensuring travelers avoid the chaos of the commercial terminals.
                    </CsTypography>
                    <Box mb={10}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        <b>Departure Services</b> – Begin your journey by avoiding the commercial terminal by arriving
                        at a
                        private terminal where travelers check in and assisted directly to a private lounge to relax
                        before departure. When boarding begins, travelers will be driven in a private car via tarmac
                        transfer directly to the flight.
                    </CsTypography>
                    <Box mb={10}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        <b>Arrival Services</b> –Avoid the chaos of the commercial terminal when you land by deplaning
                        directly
                        to a private tarmac car transfer to a private lounge to enjoy refreshments while your bags are
                        delivered to you. For inbound international flights, travelers will be taken to a private
                        immigration and customs checkpoint to be processed, ensuring an expedited process, and directly
                        to your driver.
                    </CsTypography>
                </Grid>
            </Grid>
        </Box>
        <Footer mt={30}/>
    </>;
}

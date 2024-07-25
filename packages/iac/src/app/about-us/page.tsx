'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import { Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';
import Image from 'next/image';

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
                    ABOUT GAC
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{
          padding: '6% 10% 0 10%',
          position: 'relative',
        }}>
            <Grid container spacing={10}>
                <Grid item md={6} textAlign={'left'}>
                    <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'}>
                        We Are Worldwide
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        Global Airport Concierge has been offering airport passenger services for over ten years, with
                        an
                        experienced team of aviation and travel professionals dedicated to making travel seamless and
                        stress-free.
                        During this time, we have transformed airport experiences across the globe, with offices in the
                        US and
                        Europe, and a network of over 1000 airports worldwide.
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        We work closely with travel agencies, airlines, corporations, card issuers & banks,
                        entertainment & events
                        companies, and individual travellers to provide specialised travel services from long-standing
                        partnerships
                        to numerous publications.
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        Global Airport Concierge is a leader in airport passenger services with a proven track record of
                        innovation,
                        customer satisfaction and service excellence.
                    </CsTypography>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
                </Grid>
            </Grid>
            <Box mb={5}/>
            <Grid container spacing={10}>
                <Grid item md={6} textAlign={'right'}>
                    <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'}>
                        High Level Of Service
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        We are a fully licensed, security cleared official provider of airport services, who actively
                        work with
                        local teams and aviation representatives to better the on-ground experience of air travel. Our
                        in-house
                        development team provides custom technology solutions to travel partners worldwide and works
                        hand in hand
                        with airports, consulting them on how to best provide a market leading passenger service
                        offering. We also
                        actively work with local vendors to provide them with the skills and technology that can help
                        them achieve a
                        high level of service.
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        Our goal is to transform the airport to a customer service experience equivalent to the best in
                        class venues
                        and make travel accessible to all, through a one stop shop providing 24/7 customer and
                        operational support.
                    </CsTypography>
                </Grid>
            </Grid>
        </Box>
        <Footer mt={30}/>
    </>;
}

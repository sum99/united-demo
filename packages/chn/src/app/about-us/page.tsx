'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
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
                    <CsTypography weight={'bold'} size={'medium'} color={'secondary.main'}>
                        Welcome to Global Airport Concierge, your trusted partner in seamless airport experiences
                        worldwide.
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        In collaboration with Travelzen Group, a premier service provider in China specializing in
                        aviation products, chartering programs, tourism, and visa services, together we are redefining
                        airport passenger services for Chinese travellers.
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        Our partnership positions us as the leading provider of premium airport services in China,
                        catering to over 1,000 airports globally.

                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        At Global Airport Concierge, we offer a comprehensive suite of services, including meet and
                        assist, porters, lounges, VIP services, and over 30 additional travel solutions.

                    </CsTypography>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
                </Grid>
            </Grid>
            <Box mb={5}/>
            <Grid container spacing={10}>
                <Grid item md={6} textAlign={'right'}>
                    <Image src={'/sample/about-2.png'} alt={''} height={500} width={500}/>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        With the introduction of Mandarin-focused passenger services, we are committed to enhancing the
                        travel experience for Chinese passengers flying abroad.
                        Our dedicated Mandarin-speaking customer support team provides real-time flight tracking and
                        guidance, ensuring stress-free navigation through international airports.
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        For travellers arriving and travelling domestically in China, our reach extends across all the
                        major domestic airports, delivering unmatched service quality to inbound passengers.
                        Together with Travelzen, we are setting new standards in airport passenger care, combining
                        cutting-edge innovation with a deep understanding of Chinese travel preferences.

                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        Join us in experiencing the future of travel, where every journey is elevated by our
                        personalized, premium service. Whether departing from or arriving in China, we are here to
                        ensure a smooth, comfortable, and unforgettable travel experience.
                        Global Airport Concierge & Travelzen – Redefining Travel, One Airport at a Time.

                    </CsTypography>
                </Grid>
            </Grid>
        </Box>
        <Footer mt={30}/>
    </>;
}

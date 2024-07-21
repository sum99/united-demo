'use client';

import { Box, Stack } from '@mui/material';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import React, { useRef } from 'react';
import BookingMini from 'gac/src/components/pages/home/BookingMini';
import { Variants } from 'framer-motion';
import Header from '@/components/elements/AppBar/CsAppBar';
import Link from 'next/link';
import Grid from '@mui/material/Grid';
import Footer from 'gac/src/components/pages/home/Footer';

const flightVariants: Variants = {
  offscreen: {
    x: -350,
    y: 0,
    opacity: 0,
  },
  onscreen: {
    opacity: 1,
    x: -150,
    y: -190,
    transition: {
      type: 'tween',
      bounce: 0.4,
      duration: 0.8,
    },
  },
};

const PaddedBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: '30px 10% 0 10%',
}));

export default function Home() {
  const elementRef = useRef(null);

  const handleBook = () => {
    if (elementRef.current) {
      elementRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  return <div style={{ width: '100%', height: '100%' }}>
        <Box
            sx={{
              height: '100vh',
              overflow: 'hidden',
              backgroundBlendMode: 'overlay',
              backgroundSize: 'cover',
              position: 'relative',
              width: '100%',
              backgroundImage: 'image-set("/sample/home-background/home-background.webp" type("image/webp"),"/sample/home-background/home-background.avif" type("image/avif"), "/sample/home-background/home-background.png" type("image/png") )',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              },
            }}
        >
            <Box sx={{
              backgroundColor: '#02151b66',
              position: 'absolute',
              top: 0,
              height: '100vh;',
              width: '100%',
            }}>
                <Header/>
                <Box mx={'10%'} mt={'10%'} position={'relative'} mb={65}>
                    <BookingMini/>
                    <Box mb={10}/>
                    <CsTypography size={'large'} color={'white.main'} align={'center'} weight={'extraBold'}
                                  component={'div'}>
                        Seamless Travel, Defined
                    </CsTypography>
                    <Box mb={15}/>
                    <CsTypography size={'medium'} color={'white.main'} align={'center'} weight={'bold'}
                                  component={'div'}>
                        Depart effortlessly. Arrive stylishly.
                    </CsTypography>
                    <Box mb={7}/>
                    <CsTypography size={'small'} color={'white.main'} align={'center'} weight={'semiBold'}
                                  component={'div'}>
                        Welcome to the VIP world of United Signature Service . Our United Signature Service concierges
                        help you every step of the way, from drop-off to departure gate, from one flight to another, or
                        from arrival to exit. It’s your journey, your way.
                    </CsTypography>
                </Box>
            </Box>
        </Box>

        <Box mt={10} sx={{ padding: '30px 0 0 10%' }}>

            <Grid container spacing={8}>
                <Grid md={6} item>
                    <Box sx={{
                      borderBottom: 'solid 2px', borderColor: '#005daa', display: 'inline-block', pb: '1rem',
                    }}>
                        <CsTypography size={'medium'} weight={'bold'} textTransform={'underline'}>
                            Discover the VIP world of United Signature Service
                        </CsTypography>
                    </Box>
                    <br/><br/>
                    <CsTypography size={'medium'} color={'secondary.main'} weight={'semiBold'}>
                        Our goal is to eliminate any complications from your travel journey and make your time at the
                        airport as seamless as possible – saving your time and energy.
                    </CsTypography><br/><br/>
                    <CsTypography size={'medium'}>
                        United Signature Service, currently available at Chicago O’Hare, New York/Newark, LaGuardia,
                        Washington Dulles, San Francisco, Houston, Los Angeles, London Heathrow, Frankfurt, Munich,
                        Berlin, Paris, Amsterdam, Milan, Rome,Tel Aviv, Beijing, Hong Kong, Melbourne, Sydney and
                        Toronto and provides a wide range of luxury concierge services that can help reduce the stress
                        and hassle of air travel.
                    </CsTypography><br/><br/>

                    <CsTypography size={'medium'}>
                        Our concierges coordinate your entire airport experience and provide the level of service you
                        want or need, whether you have a complex travel itinerary, or need language assistance.
                    </CsTypography><br/><br/>

                    <CsTypography size={'mediumLarge'} color={'secondary.main'} weight={'semiBold'}>
                        It’s time you traveled your way with United Signature Service.
                    </CsTypography><br/><br/>
                </Grid>
                <Grid md={6} item
                      sx={{
                        backgroundSize: 'cover',
                        position: 'relative',
                        backgroundImage: 'image-set("/sample/home2.jpg" type("image/webp") )',

                      }}
                >
                </Grid>
            </Grid>

        </Box>
         <Footer />
    </div>;
}

'use client';

import { Box, Stack } from '@mui/material';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import React, { useRef } from 'react';
import GButton from 'gac/src/components/elements/GButton/GButton';
import BookingMini from 'gac/src/components/pages/home/BookingMini';
import WhyUs from 'gac/src/components/pages/home/WhyUs';
import SeamlessInnovation from 'gac/src/components/pages/home/SeamlessInnovation';
import CoreServices from 'gac/src/components/pages/home/CoreServices';
import TextTyping from 'gac/src/components/pages/home/TextTyping';
import { motion, Variants } from 'framer-motion';
import FeaturedServices from 'gac/src/components/pages/home/FeaturedServices';
import AncillaryServices from 'gac/src/components/pages/home/AncillaryServices';
import Partners from 'gac/src/components/pages/home/Partners';
import OurVision from 'gac/src/components/pages/home/OurVision';
import Footer from '@/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import { translate } from '@/lib/i18n';
import LongArrow from '../../public/icons/long-arrow.svg';
import Plane from '../../public/sample/flight.png';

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

const socialVariants: Variants = {
  offscreen: {
    opacity: 0,
    x: 20,
  },
  onscreen: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 30,
      mass: 1,
      delay: 1,
    },
  },
};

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
              minHeight: '850px',
              height: { xs: '12vh', md: '100vh' },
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
              backgroundColor: '#02151b9c',
              position: 'absolute',
              top: 0,
              height: '100vh;',
              width: '100%',
            }}>
                <Header/>
                <PaddedBox pr={'3% !important'} sx={{ display: { xs: 'none', md: 'block' } }}>
                    <Grid container spacing={2}>
                        <Grid item md={7}>
                            <Box mt={'10%'}>

                                <CsTypography size={'smallish'} color={'common.white'}>home.welcome</CsTypography>
                                <CsTypography component={'div'} weight={'bold'} size={'huge'}
                                              color={'common.white'}>
                                    <TextTyping/>
                                </CsTypography>
                                <br/>
                                <GButton
                                    onClick={handleBook}
                                    noHover
                                    size={'large'}
                                    disableElevation
                                    disableRipple>
                                    {translate('home.cta')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                                  alt={'long-arrow'}/>
                                </GButton>
                            </Box>
                        </Grid>
                        <Grid item md={5} textAlign={'end'}>
                            <motion.div
                                initial="offscreen"
                                whileInView="onscreen"
                                variants={socialVariants}
                                viewport={{ once: true }}
                            >
                                <Stack spacing={20} display={'inline-block'} mt={'10%'} width={70}>
                                    <Box>
                                        <Box sx={{ transform: 'rotate(90deg)' }} display={'inline-block'}
                                             width={'100px'}>
                                            <GButton variant={'text'} color={'white'} target={'_blank'}
                                                     href="https://www.facebook.com/GlobalAirportConcierge">Facebook</GButton>
                                        </Box>
                                    </Box>
                                    <Box>
                                        <Box sx={{ transform: 'rotate(90deg)' }} display={'inline-block'}
                                             width={'100px'}>
                                            <GButton variant={'text'} color={'white'}
                                                     href={'https://www.instagram.com/globalairportconcierge'}
                                                     target={'_blank'}>Instagram</GButton>
                                        </Box>
                                    </Box>
                                    <Box>
                                        <Box sx={{ transform: 'rotate(90deg)' }} display={'inline-block'}
                                             width={'100px'}>
                                            <GButton variant={'text'} color={'white'} target={'_blank'}
                                                     href={'https://www.linkedin.com/company/global-airport-concierge'}>LinkedIn</GButton>
                                        </Box>
                                    </Box>
                                    <Box>
                                        <Box sx={{ transform: 'rotate(90deg)' }} display={'inline-block'}
                                             width={'100px'}>
                                            <GButton variant={'text'} color={'white'} target={'_blank'}
                                                     href={'https://twitter.com/vippassenger/'}>Twitter</GButton>
                                        </Box>
                                    </Box>
                                </Stack>
                            </motion.div>
                        </Grid>
                    </Grid>
                </PaddedBox>
            </Box>
        </Box>

        <Box sx={{ mx: { md: '10%', xs: '0%' }, mb: { xs: 0, md: 65 } }} position={'relative'} >
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                <motion.div
                    ref={elementRef}
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: 1 }}
                >
                    <motion.div style={{ ...{ position: 'absolute', zIndex: '5' } }} variants={flightVariants}>
                        <Image src={Plane} alt={''} height={250}/>
                    </motion.div>
                </motion.div>
            </Box>
            <BookingMini/>
        </Box>
        <PaddedBox>
            <WhyUs/>
        </PaddedBox>

        <SeamlessInnovation/>

        <PaddedBox>
            <CoreServices/>
        </PaddedBox>

        <FeaturedServices mt={15}/>
        <AncillaryServices mt={30}/>

        <Box px={'5%'} mt={60}>
            <Partners/>
        </Box>

        <PaddedBox>
            <OurVision/>
        </PaddedBox>
        <Footer mt={30}/>
    </div>;
}

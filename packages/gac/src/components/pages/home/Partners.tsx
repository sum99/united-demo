import React from 'react';
import { Box, BoxOwnProps } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import FlightIcon from '@mui/icons-material/Flight';
import 'swiper/css';
import 'swiper/css/autoplay';
import GButton from 'gac/src/components/elements/GButton/GButton';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { CardContent, Stack, useMediaQuery } from '@mui/material';
import Card from '@mui/material/Card';
import LongArrow from '@public/icons/long-arrow.svg';
import Plane from '@public/sample/flight.png';
import Travelzen from '@public/partners/travelzen-logo.png';
import Visa from '@public/partners/visa.png';
import GBlue from '@public/partners/g-blue.png';
import DClub from '@public/partners/d-club.png';
import UAirline from '@public/partners/u-airlines.png';
import { translate } from '@/lib/i18n';
import { useTheme } from '@mui/material/styles';

const flightVariants: Variants = {
  offscreen: {
    x: 200,
    y: 0,
    opacity: 0,
  },
  onscreen: {
    opacity: 1,
    x: 150,
    y: -50,
    transition: {
      type: 'tween',
      bounce: 0.4,
      duration: 0.8,
    },
  },
};

export default function Partners(props: BoxOwnProps) {
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));
  return (
        <Box position="relative">
            <Box
                sx={{
                  overflowY: 'hidden',
                  borderRadius: '20px',
                  height: '500px',
                  backgroundBlendMode: 'overlay',
                  backgroundSize: 'cover',
                  position: 'relative',
                  width: '100%',
                  textAlign: 'center',
                  backgroundImage: 'url("/sample/partners.png")',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: `${theme.palette.secondary.main}cc`,
                  },
                }}
                {...props}
            >
                <Box sx={{ padding: matchDownMd ? '40px' : '150px 20%', position: 'relative' }}>
                    <CsTypography size={'medium'} weight={'bold'} color={'white.main'}>
                        home.vision.cta
                    </CsTypography>
                    <Box mb={5}/>
                    <CsTypography size={'large'} weight={'bold'} color={'white.main'}>
                        home.vision.offer
                    </CsTypography>
                    <Box mb={5}/>
                    <CsTypography component={'div'} color={'primary'} size={'regular'}>
                        ----------
                        <FlightIcon sx={{
                          verticalAlign: 'bottom', mx: 3, transform: 'rotate(40deg)', color: 'white.main',
                        }}/>
                        ----------
                    </CsTypography>
                    <Box mb={5}/>
                    <GButton
                        href={'/booking'}
                        noHover
                        size={'large'}
                        disableElevation
                        disableRipple>
                        {translate('home.vision.book')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                              alt={'long-arrow'}/>
                    </GButton>
                </Box>
            </Box>
            <Stack
                justifyContent="center"
                alignItems="center"
                direction={matchDownMd ? 'column' : 'row'}
                spacing={5}
                sx={{
                  height: matchDownMd ? 'auto' : '100px',
                  position: matchDownMd ? 'static' : 'absolute',
                  marginTop: matchDownMd ? '20px' : '0',
                  px: '5%',
                  py: '0',
                  bottom: '-10%',
                  width: 'fill-available',
                }}>
                <Card sx={{ boxShadow: '0px 0px 15px 0px rgba(8, 76, 97, 0.2)', height: '100px', width: matchDownMd ? '100%' : '215px' }}>
                    <CardContent sx={{ height: '60px', textAlign: 'center' }}>
                        <Image src={Travelzen} alt={'home image'} style={{ width: 'auto', height: '60px' }}/>
                    </CardContent>
                </Card>
                <Card sx={{ boxShadow: '0px 0px 15px 0px rgba(8, 76, 97, 0.2)', height: '100px', width: matchDownMd ? '100%' : '215px' }}>
                    <CardContent sx={{ height: '60px', textAlign: 'center' }}>
                        <Image src={Visa} alt={'home image'} style={{ width: 'auto', height: '60px' }}/>
                    </CardContent>
                </Card>
                <Card sx={{ boxShadow: '0px 0px 15px 0px rgba(8, 76, 97, 0.2)', height: '100px', width: matchDownMd ? '100%' : '215px' }}>
                    <CardContent sx={{ height: '60px', textAlign: 'center' }}>
                        <Image src={GBlue} alt={'home image'} style={{ width: 'auto', height: '55px' }}/>
                    </CardContent>
                </Card>
                <Card sx={{ boxShadow: '0px 0px 15px 0px rgba(8, 76, 97, 0.2)', height: '100px', width: matchDownMd ? '100%' : '215px' }}>
                    <CardContent sx={{ height: '60px', textAlign: 'center' }}>
                        <Image src={DClub} alt={'home image'} style={{ width: 'auto', height: '60px' }}/>
                    </CardContent>
                </Card>
                <Card sx={{ boxShadow: '0px 0px 15px 0px rgba(8, 76, 97, 0.2)', height: '100px', width: matchDownMd ? '100%' : '215px' }}>
                    <CardContent sx={{ height: '60px', textAlign: 'center' }}>
                        <Image src={UAirline} alt={'home image'} style={{ width: 'auto', height: '60px' }}/>
                    </CardContent>
                </Card>
            </Stack>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                <motion.div
                initial="offscreen"
                whileInView="onscreen"
                style={{
                  position: 'absolute',
                  top: '300px',
                  right: '150px',
                }}
                viewport={{ once: true }}
                variants={flightVariants}
            >
                <Image src={Plane} alt={''} height={250} style={{ transform: 'scale(-1, 1)' }}/>
            </motion.div>
            </Box>
        </Box>
  );
}

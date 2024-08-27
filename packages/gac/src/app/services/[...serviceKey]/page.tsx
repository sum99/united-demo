'use client';

import React, { useEffect, useState } from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import { Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import { useParams } from 'next/navigation';
import Grid from '@mui/material/Grid';
import GAnimatedHeader from 'gac/src/components/elements/GAnimatedHeader/GAnimatedHeader';
import FlightIcon from '@mui/icons-material/Flight';
import GButton from 'gac/src/components/elements/GButton/GButton';
import { translate } from '@/lib/i18n';
import Image from 'next/image';
import LongArrow from '@public/icons/long-arrow.svg';
import { motion, Variants } from 'framer-motion';
import allService from 'gac/src/lib/services';
import CsLink from '@/components/elements/CsLink/CsLink';

const img2: Variants = {
  offscreen: {
    opacity: 0,
    y: -100,
    transition: {
      duration: 0.2,
    },
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 30,
      mass: 1,
      delay: 0,
    },
  },
};

export default function ServicePage() {
  const [service, setService] = useState<any>({});
  const { serviceKey } = useParams();

  useEffect(() => {
    setService(allService().find((item) => (item.title?.toLowerCase().replace(/ /g, '_') === decodeURIComponent(serviceKey[0]))));
  }, [serviceKey]);

  if (!service) {
    return null;
  }

  return <>
        <Box sx={{
          height: '50vh',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'relative',
          width: '100%',
          backgroundImage: `url("/service_image/${service.title?.toLowerCase().replace(/ /g, '_')}.jpg")`,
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
                    {service.title}
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{ padding: '6% 10% 0 10%', position: 'relative' }}>
            <Grid container>
                <Grid item md={6}>
                    <Box>
                        <GAnimatedHeader>
                            <CsTypography size={'large'} weight={'bold'} color={'primary'}>
                                {service.title}
                            </CsTypography>
                            <Box mb={4}/>
                            <Box mb={4}/>
                            <CsTypography component={'div'} color={'primary'} size={'regular'}>
                                <FlightIcon sx={{
                                  verticalAlign: 'bottom', mr: 3, transform: 'rotate(40deg)', color: 'white.main',
                                }}/>
                                ----------
                            </CsTypography>
                            <Box mb={4}/>
                            <CsTypography lineHeight={'30px'}>
                                {service.description}
                            </CsTypography>
                            <Box mb={4}/>
                        </GAnimatedHeader>
                        <CsLink href={serviceKey == 'hotel_bookings' ? 'https://globalairportconcierge.zenhotels.com/' : (serviceKey == 'cibt_visa' ? 'https://cibtvisas.co.uk/?login=gac' : '/booking')}>
                            <GButton
                                noHover
                                size={'large'}
                                disableElevation
                                disableRipple>
                                {translate('home.cta')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                              alt={'long-arrow'}/>
                            </GButton>
                        </CsLink>
                    </Box>
                </Grid>
                <Grid item md={6} textAlign={'center'}>

                    <motion.div
                        initial="offscreen"
                        whileInView="onscreen"
                        variants={img2}
                        viewport={{ once: true }}
                    >

                        <Box sx={{
                          display: 'inline-block',
                          height: '600px',
                          width: '500px',
                          backgroundSize: 'cover',
                          position: 'relative',
                          backgroundImage: `url("/service_image/${service.title?.toLowerCase().replace(/ /g, '_')}.jpg")`,
                        }}>
                        </Box>
                    </motion.div>
                </Grid>
            </Grid>
        </Box>

        <Footer mt={30}/>
    </>;
}

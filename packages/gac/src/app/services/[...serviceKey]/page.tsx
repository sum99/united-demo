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
import CsLink from 'gac/src/components/elements/CsLink/CsLink';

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

            {service.title === 'Airport by Invitation'
              ? <Grid container spacing={6}>
                    <Grid item md={12}>
                        <CsTypography size={'medium'} lineHeight={1.5}>
                            Our Airport by Invitation (ABI) is our most exclusive, premium service offered at over 100
                            airports worldwide. The ABI service caters to VIP travelers on commercial flights by
                            providing
                            exclusive access to private terminals, ensuring travellers avoid the chaos of the commercial
                            terminals. With media discretion guaranteed, this is the only way to ensure complete privacy
                            prior to your flight.
                        </CsTypography>
                        <Box mb={10}/>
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
                              height: '300px',
                              width: '600px',
                              backgroundSize: 'cover',
                              position: 'relative',
                              backgroundImage: 'url("/service_image/airport_by_invitation-1.png")',
                            }}>
                            </Box>
                        </motion.div>
                    </Grid>
                    <Grid item md={6}>
                        <Box>
                            <GAnimatedHeader>
                                <CsTypography component={'div'} size={'medium'} weight={'bold'} sx={{ marginBottom: 5 }}>
                                    Departure Services
                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Arrive at a private terminal entrance where you will be met by our dedicated
                                    concierge greeters who will escort you to your suite and handle your luggage
                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Speed through the security process with private security screening, directly in the
                                    lounge
                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Relax in luxurious and beautifully designed indoor and outdoor lounges with salon,
                                    spa and entertainment amenities (amenities differ depending on location)
                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Once it is time for boarding, be driven by a luxury car directly to your plane door
                                </CsTypography>
                                <Box mb={4}/>
                            </GAnimatedHeader>
                        </Box>
                    </Grid>
                    <Grid item md={6}>
                        <Box>
                            <GAnimatedHeader>
                                <CsTypography component={'div'} size={'medium'} weight={'bold'} sx={{ marginBottom: 5 }}>
                                    Arrival Services
                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Our concierge greeters will be waiting for you at the plane door once you land. They
                                    will escort you from the jet bridge to our luxury car, ready to take you back to the
                                    private terminal

                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Clear Immigration and Customs seamlessly in the private terminal

                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Relax in luxurious and beautifully designed indoor and outdoor lounges with salon,
                                    spa and entertainment amenities while you wait for your bags (amenities differ
                                    depending on location)

                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Our concierge greeters will handle your luggage and escort you to your driver to
                                    ensure a seamless exit from the airport

                                </CsTypography>
                                <Box mb={4}/>
                            </GAnimatedHeader>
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
                              height: '300px',
                              width: '600px',
                              backgroundSize: 'cover',
                              position: 'relative',
                              backgroundImage: 'url("/service_image/airport_by_invitation-2.png")',
                            }}>
                            </Box>
                        </motion.div>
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
                              height: '300px',
                              width: '600px',
                              backgroundSize: 'cover',
                              position: 'relative',
                              backgroundImage: 'url("/service_image/airport_by_invitation-3.png")',
                            }}>
                            </Box>
                        </motion.div>
                    </Grid>
                    <Grid item md={6}>
                        <Box>
                            <GAnimatedHeader>
                                <CsTypography component={'div'} size={'medium'} weight={'bold'} sx={{ marginBottom: 5 }}>
                                    Connection Services
                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Our concierge greeters will be waiting for you at the plane door once you land. They
                                    will escort you from the jet bridge to our luxury car, ready to take you back to the
                                    private terminal

                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Clear Immigration and Customs seamlessly in the private terminal

                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Relax in luxurious and beautifully designed indoor and outdoor lounges with salon,
                                    spa and entertainment amenities while you wait for your bags (amenities differ
                                    depending on location)

                                </CsTypography>
                                <CsTypography component={'div'} size={'small'} sx={{ marginBottom: 5 }}>
                                    Once it is time for boarding, be driven by a luxury car directly to your plane door

                                </CsTypography>
                                <Box mb={4}/>
                            </GAnimatedHeader>
                        </Box>
                    </Grid>
                    <Grid item md={12} textAlign={'center'}>
                        <CsLink
                            href='/booking'>
                            <GButton
                                noHover
                                size={'large'}
                                disableElevation
                                disableRipple>
                                {translate('home.cta')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                              alt={'long-arrow'}/>
                            </GButton>
                        </CsLink>
                    </Grid>

                </Grid>
              : <Grid container>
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
                            <CsLink
                                href={serviceKey == 'hotel_bookings' ? 'https://globalairportconcierge.zenhotels.com/' : (serviceKey == 'cibt_visa' ? 'https://cibtvisas.co.uk/?login=gac' : '/booking')}>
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
                </Grid>}

        </Box>

        <Footer mt={30}/>
    </>;
}

import React from 'react';
import { Box, Stack } from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Grid from '@mui/material/Grid';
import Link from 'next/link';
import TallLogo from '@/components/elements/Logos/TallLogo';
import moment from 'moment/moment';
import { useTheme } from '@mui/material/styles';
import allService from 'gac/src/lib/services';

const services = [
  { name: 'Airport By Invitation', link: '/services/exclusive-airport' },
  { name: 'Porter Service', link: '/services/baggage-porters' },
  { name: 'Fast Track', link: '/services/fast-track' },
  { name: 'CIBT Visa', link: '/services/cibt-visa' },
  { name: 'Tax Reclaim', link: '/services/tax-reclaim' },
  { name: 'Personal Shopper', link: '/services/personal-shopper' },
  { name: 'Special Requests', link: '/services/special-requests' },
  { name: 'Meet & Assist', link: '/services/meet-assist' },
  { name: 'Car Transfer', link: '/services/chauffeur-car' },
  { name: 'Baggage Wrap', link: '/services/baggage-wrap' },
  { name: 'Meeting and Conference Rooms', link: '/services/meeting-rooms' },
  { name: 'Baggage Delivery', link: '/services/baggage-delivery' },
  { name: 'Hotel Bookings', link: '/services/hotel-bookings' },
];

const links = [
  { name: 'Special Requests', link: '/services/special-requests' },
  { name: 'Meet & Assist', link: '/services/meet-assist' },
  { name: 'Car Transfer', link: '/services/chauffeur-car' },
  { name: 'Baggage Wrap', link: '/services/baggage-wrap' },
];

const help = [
  { name: 'Special Requests', link: '/services/special-requests' },
  { name: 'Meet & Assist', link: '/services/meet-assist' },
  { name: 'Baggage Wrap', link: '/services/baggage-wrap' },
];

export default function Footer(props) {
  const theme = useTheme();
  return <><Box sx={{
    height: '700px',
    overflow: 'hidden',
    backgroundBlendMode: 'overlay',
    backgroundSize: 'cover',
    position: 'relative',
    width: '100%',
    backgroundImage: 'url("/sample/world-map.png")',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: `${theme.palette.secondary.main}e0`,
    },
  }} {...props}>
        <Box sx={{
          height: '770px',
          overflow: 'hidden',
          backgroundBlendMode: 'overlay',
          position: 'absolute',
          width: '100%',
          backgroundImage: 'url("/sample/path-flight.svg")',
          backgroundSize: 'auto',
          backgroundPosition: 'left bottom',
          backgroundRepeat: 'no-repeat',
        }}>
        </Box>
        <Grid container>
            <Grid item md={7} position={'relative'} spacing={10}>
                <Stack direction={'row'} ml={'20%'} mt={'10%'} spacing={40}>
                    <Box>
                        <CsTypography size={'medium'} color={'white.main'}
                                      weight={'bold'}>headings.discover_services</CsTypography>
                        <Box mb={5}/>
                        {allService().map((service, index) => (
                            <Box key={index} mb={2}>
                                <Link href={`/services/${service.title?.toLowerCase().replace(/ /g, '_')}`} style={{ textDecoration: 'none' }}>
                                    <CsTypography size="verySmall" color="white.main">
                                        {service.title}
                                    </CsTypography>
                                </Link>
                            </Box>
                        ))}
                    </Box>
                    <Box>
                        <CsTypography size={'medium'} color={'white.main'}
                                      weight={'bold'}>Useful Links</CsTypography>
                        <Box mb={2}/>
                            <Box mb={2}>
                                <Link href={'/booking'} style={{ textDecoration: 'none' }}>
                                    <CsTypography size="verySmall" color="white.main">
                                        Access your booking/quote
                                    </CsTypography>
                                </Link>
                            </Box>
                              <Box mb={2}>
                                <Link href={'/booking'} style={{ textDecoration: 'none' }}>
                                    <CsTypography size="verySmall" color="white.main">
                                        Customer Testimonials
                                    </CsTypography>
                                </Link>
                            </Box>
                              <Box mb={2}>
                                <Link href={'/booking'} style={{ textDecoration: 'none' }}>
                                    <CsTypography size="verySmall" color="white.main">
                                        Our Partners
                                    </CsTypography>
                                </Link>
                            </Box>
                              <Box mb={2}>
                                <Link href={'/booking'} style={{ textDecoration: 'none' }}>
                                    <CsTypography size="verySmall" color="white.main">
                                        Corporate Signup
                                    </CsTypography>
                                </Link>
                            </Box>
                        <Box mb={15}/>
                        <CsTypography size={'medium'} color={'white.main'}
                                      weight={'bold'}>Help</CsTypography>
                        <Box mb={5}/>
                        <Box mb={2}>
                            <Link href={'/terms-conditions'} style={{ textDecoration: 'none' }}>
                                <CsTypography size="verySmall" color="white.main">
                                    Terms & Conditions
                                </CsTypography>
                            </Link>
                        </Box>
                        <Box mb={2}>
                            <Link href={'/faqs'} style={{ textDecoration: 'none' }}>
                                <CsTypography size="verySmall" color="white.main">
                                    FAQ’s
                                </CsTypography>
                            </Link>
                        </Box>
                        <Box mb={2}>
                            <Link href={'/privacy-policy'} style={{ textDecoration: 'none' }}>
                                <CsTypography size="verySmall" color="white.main">
                                    Privacy Policy
                                </CsTypography>
                            </Link>
                        </Box>
                        <Box mb={2}>
                            <Link href={'/contact-us'} style={{ textDecoration: 'none' }}>
                                <CsTypography size="verySmall" color="white.main">
                                    Contact Us
                                </CsTypography>
                            </Link>
                        </Box>
                    </Box>
                </Stack>
            </Grid>
            <Grid item md={5} textAlign={'center'} position={'relative'}>
                <Box textAlign={'left'} width={350} display={'inline-block'}>
                    <Box bgcolor={'white.main'} width={230} height={320} textAlign={'center'}
                         sx={{ borderRadius: '0px 0px 150px 150px' }}>
                        <TallLogo maxWidth={150} width={'inherit'} color={'#084d61'} mt={10}/>
                    </Box>
                    <Box mb={15}/>

                    <CsTypography size={'medium'} color={'white.main'} weight={'bold'}>
                        US: +1-866-662-4952<br/>
                        UK: +44-8000-124-007<br/>
                        IN: +91-000-800-919-0604<br/>
                    </CsTypography>
                    <Box mb={5}/>
                    <CsTypography color={'white.main'} translate={false}>
                        customerservices@globalairportconcierge.com
                    </CsTypography>
                </Box>

            </Grid>
        </Grid>
    </Box>

        <Box bgcolor={'secondary.light'} p={6.5}>
            <CsTypography component={'div'} textAlign={'center'} color={'white.main'}
                          variable={{ year: 2024 }}>copyright</CsTypography>
        </Box>

    </>;
}

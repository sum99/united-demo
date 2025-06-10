import React from 'react';
import {
  Box, Stack, useMediaQuery, Grid,
} from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Link from 'next/link';
import TallLogo from '@/components/elements/Logos/TallLogo';
import { useTheme } from '@mui/material/styles';
import allService from 'gac/src/lib/services';
import ScrollToTop from 'gac/src/components/elements/ScrollToTop';
import { translate } from '@/lib/i18n';

export default function Footer(props) {
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));
  return (
        <>
            <ScrollToTop />
            <Box
                sx={{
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
                }}
                {...props}
            >
                <Box
                    sx={{
                      height: '770px',
                      overflow: 'hidden',
                      backgroundBlendMode: 'overlay',
                      position: 'absolute',
                      width: '100%',
                      backgroundImage: 'url("/sample/path-flight.svg")',
                      backgroundSize: 'auto',
                      backgroundPosition: 'left bottom',
                      backgroundRepeat: 'no-repeat',
                    }}
                />
                <Grid container>
                    <Grid item md={7} xs={12} position={'relative'}>
                        <Stack
                            direction={'row'}
                            ml={'20%'}
                            mt={'10%'}
                            spacing={matchDownMd ? 0 : 40}
                        >
                            {/* Discover Services Section */}
                            <Box>
                                <CsTypography size="medium" color="white.main" weight="bold">
                                    {translate('headings.discover_services')}
                                </CsTypography>
                                <Box mb={5} />
                                {allService().map((service, index) => (
                                    <Box key={index} mb={2}>
                                        <Link
                                            href={`/services/${service.title?.toLowerCase().replace(/ /g, '_')}`}
                                            style={{ textDecoration: 'none' }}
                                        >
                                            <CsTypography size="verySmall" color="white.main">
                                                {service.title}
                                            </CsTypography>
                                        </Link>
                                    </Box>
                                ))}
                            </Box>

                            {/* Useful Links Section */}
                            <Box>
                                <CsTypography size="medium" color="white.main" weight="bold">
                                    Useful Links
                                </CsTypography>
                                <Box mb={2} />
                                <Box mb={2}>
                                    <Link href="/booking" style={{ textDecoration: 'none' }}>
                                        <CsTypography size="verySmall" color="white.main">
                                            Access your booking/quote
                                        </CsTypography>
                                    </Link>
                                </Box>
                                <Box mb={2}>
                                    <Link href="/partnerships" style={{ textDecoration: 'none' }}>
                                        <CsTypography size="verySmall" color="white.main">
                                            Our Partners
                                        </CsTypography>
                                    </Link>
                                </Box>
                                <Box mb={15} />

                                {/* Help Section */}
                                <CsTypography size="medium" color="white.main" weight="bold">
                                    Help
                                </CsTypography>
                                <Box mb={5} />
                                <Box mb={2}>
                                    <Link href="/terms-conditions" style={{ textDecoration: 'none' }}>
                                        <CsTypography size="verySmall" color="white.main">
                                            Terms & Conditions
                                        </CsTypography>
                                    </Link>
                                </Box>
                                <Box mb={2}>
                                    <Link href="/faqs" style={{ textDecoration: 'none' }}>
                                        <CsTypography size="verySmall" color="white.main">
                                            FAQ’s
                                        </CsTypography>
                                    </Link>
                                </Box>
                                <Box mb={2}>
                                    <Link href="/privacy-policy" style={{ textDecoration: 'none' }}>
                                        <CsTypography size="verySmall" color="white.main">
                                            Privacy Policy
                                        </CsTypography>
                                    </Link>
                                </Box>
                                <Box mb={2}>
                                    <Link href="/contact-us" style={{ textDecoration: 'none' }}>
                                        <CsTypography size="verySmall" color="white.main">
                                            Contact Us
                                        </CsTypography>
                                    </Link>
                                </Box>
                            </Box>
                        </Stack>
                    </Grid>
                    {/* Right Side Section */}
                    <Grid
                        item
                        md={5}
                        xs={12}
                        textAlign={'center'}
                        position={'relative'}
                        sx={{ display: matchDownMd ? 'none' : 'auto' }}
                    >
                        <Box textAlign={'left'} width={350} display={'inline-block'}>
                            <Box
                                bgcolor={'white.main'}
                                width={230}
                                height={320}
                                textAlign={'center'}
                                sx={{ borderRadius: '0px 0px 150px 150px' }}
                            >
                                <Box bgcolor={'white.main'} textAlign={'center'}>
                                    <TallLogo maxWidth={150} width={'110px'} mt={10} />
                                </Box>
                            </Box>
                            <Box mb={15} />
                            <CsTypography size="medium" color="white.main" weight="bold">
                                 <div className='htl'>
                        US: +1-866-662-4952<br/>
                        UK: +44-8000-124-007<br/>
                        IN: +91-000-800-919-0604<br/>
                        </div>
                            </CsTypography>
                            <Box mb={5} />
                            <CsTypography color="white.main" translate={false}>
                                <div className="htl">customerservices@globalairportconcierge.com</div>
                            </CsTypography> 
                        </Box>
                    </Grid>
                </Grid>
            </Box>
            <Box bgcolor={'secondary.light'} p={6.5}>
                <CsTypography component="div" textAlign="center" color="white.main" variable={{ year: 2024 }}>
                    copyright
                </CsTypography>
            </Box>
        </>
  );
}
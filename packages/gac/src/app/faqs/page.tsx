'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import { Box, CardContent, CardMedia } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import { coreServices } from '@/lib/services';
import GButton from '@/components/elements/GButton/GButton';
import { translate } from '@/lib/i18n';
import { styled } from '@/theme/proxy/style';
import Card from '@mui/material/Card';
import { Theme } from '@mui/system';

const ReviewCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  position: 'relative',
  border: '0',
  background: theme.palette.primary.main,
  borderRadius: '10px',
  padding: '0px',
  lineHeight: '2',
  height: '500px',
  textAlign: 'center',

}));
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
                    FAQ's
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{
          padding: '6% 10% 0 10%',
          position: 'relative',
        }}>
            <Grid container>
                <Grid container spacing={2}>

                    <Grid container>
                          <Grid md={4} sm={12} item>
                            <ReviewCard variant={'outlined'} sx={{ mr: '30px' }}>
                                <CardMedia
                                    sx={{ height: 'inherit' }}
                                    image='/service_image/meet_&_assist.jpg'
                                    title='Meet and Greet'
                                />
                                <CardContent sx={{
                                  position: 'absolute',
                                  bottom: 0,
                                  background: 'linear-gradient(to top, black, transparent)',
                                  width: 'fill-available',

                                }}>
                                    <CsTypography
                                        size={'small'}
                                        weight={'bold'}
                                        color={'white.main'}>Meet and Greet</CsTypography>
                                    <br />
                                    <GButton
                                        target='_blank'
                                        href={'https://globalairportconcierge.zendesk.com/hc/en-gb/sections/360001083100-Meet-and-Greet'}
                                        size={'medium'}
                                        disableElevation
                                        variant={'outlined'}
                                        color={'white'}
                                        disableRipple>
                                        {translate('See Our FAQ')}
                                    </GButton>
                                </CardContent>
                            </ReviewCard>
                        </Grid>
                          <Grid md={4} sm={12} item>
                            <ReviewCard variant={'outlined'} sx={{ mr: '30px' }}>
                                <CardMedia
                                    sx={{ height: 'inherit' }}
                                    image='/service_image/signature_service.png'
                                    title='United Signature Service'
                                />
                                <CardContent sx={{
                                  position: 'absolute',
                                  bottom: 0,
                                  background: 'linear-gradient(to top, black, transparent)',
                                  width: 'fill-available',

                                }}>
                                    <CsTypography
                                        size={'small'}
                                        weight={'bold'}
                                        color={'white.main'}>United Signature Service</CsTypography>
                                    <br />
                                    <GButton
                                        target='_blank'
                                        href={'https://globalairportconcierge.zendesk.com/hc/en-gb/sections/360001083300-United-Signature-Service'}
                                        size={'medium'}
                                        disableElevation
                                        variant={'outlined'}
                                        color={'white'}
                                        disableRipple>
                                        {translate('See Our FAQ')}
                                    </GButton>
                                </CardContent>
                            </ReviewCard>
                        </Grid>
                          <Grid md={4} sm={12} item>
                            <ReviewCard variant={'outlined'} sx={{ mr: '30px' }}>
                                <CardMedia
                                    sx={{ height: 'inherit' }}
                                    image='/service_image/airport_by_invitation.jpg'
                                    title='Airport by Invitation'
                                />
                                <CardContent sx={{
                                  position: 'absolute',
                                  bottom: 0,
                                  background: 'linear-gradient(to top, black, transparent)',
                                  width: 'fill-available',

                                }}>
                                    <CsTypography
                                        size={'small'}
                                        weight={'bold'}
                                        color={'white.main'}>Airport by Invitation</CsTypography>
                                    <br />
                                    <GButton
                                        target='_blank'
                                        href={'https://globalairportconcierge.zendesk.com/hc/en-gb/sections/360001083300-United-Signature-Service'}
                                        size={'medium'}
                                        disableElevation
                                        variant={'outlined'}
                                        color={'white'}
                                        disableRipple>
                                        {translate('See Our FAQ')}
                                    </GButton>
                                </CardContent>
                            </ReviewCard>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Box>
        <Footer mt={30}/>
    </>;
}

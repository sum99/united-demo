import {
  Box, CardContent, CardMedia, useMediaQuery,
} from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import FlightIcon from '@mui/icons-material/Flight';
import Grid from '@mui/material/Grid';
import React from 'react';
import { styled } from '@/theme/proxy/style';
import Card from '@mui/material/Card';
import { Theme } from '@mui/system';
import GButton from 'gac/src/components/elements/GButton/GButton';
import { coreServices } from 'gac/src/lib/services';
import { translate } from '@/lib/i18n';
import { useTheme } from '@mui/material/styles';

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
export default function CoreServices() {
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));
  return <>
        <Box textAlign={'center'} mb={15}>
            <CsTypography size={'large'} weight={'bold'} color={'secondary.main'}>home.core_services</CsTypography>
            <Box mb={2}/>
            <CsTypography component={'div'} color={'primary'} size={'regular'}>
                ----------
                <FlightIcon sx={{
                  verticalAlign: 'bottom',
                  mx: 3,
                  transform: 'rotate(40deg)',
                  color: 'secondary.main',
                }}/>
                ----------
            </CsTypography>
        </Box>
        <Grid container>
            <Grid container spacing={2}>

                <Grid container spacing={5}>
                    {coreServices.map((coreService) => <Grid md={3} sm={12} xs={12} item>
                        <ReviewCard variant={'outlined'} sx={{ mr: matchDownMd ? 0 : '30px' }}>
                            <CardMedia
                                sx={{ height: 'inherit' }}
                                image={coreService.imageUrl}
                                title={coreService.title}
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
                                    color={'white.main'}>{coreService.title}</CsTypography>
                                <br />
                                <GButton
                                    href={`/services/${coreService.title?.toLowerCase()
                                      .replace(/ /g, '_')}`}
                                    size={'medium'}
                                    disableElevation
                                    variant={'outlined'}
                                    color={'white'}
                                    disableRipple>
                                    {translate('buttons.explore')}
                                </GButton>
                            </CardContent>
                        </ReviewCard>
                    </Grid>)}
                </Grid>
            </Grid>
        </Grid>
    </>;
}

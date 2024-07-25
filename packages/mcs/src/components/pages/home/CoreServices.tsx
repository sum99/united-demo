import { Box, CardContent, CardMedia } from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import FlightIcon from '@mui/icons-material/Flight';
import Grid from '@mui/material/Grid';
import React from 'react';
import { styled } from '@/theme/proxy/style';
import Card from '@mui/material/Card';
import { Theme } from '@mui/system';
import GButton from 'gac/src/components/elements/GButton/GButton';
import Image from 'next/image';
import { coreServices } from 'gac/src/lib/services';
import { translate } from '@/lib/i18n';
import LongArrow from '../../../../public/icons/long-arrow.svg';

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

                <Grid container>
                    {coreServices.map((coreService) => <Grid md={3} sm={12} item>
                        <ReviewCard variant={'outlined'} sx={{ mr: '30px' }}>
                            <CardMedia
                                sx={{ height: 'inherit' }}
                                image={coreService.imageUrl}
                                title={coreService.title}
                            />
                            <CardContent sx={{
                              position: 'absolute',
                              bottom: 0,
                            }}>
                                <CsTypography
                                    size={'small'}
                                    weight={'bold'}
                                    color={'white.main'}>{coreService.title}</CsTypography>
                                <GButton
                                    href={`/services/${coreService.title?.toLowerCase()
                                      .replace(/ /g, '_')}`}
                                    variant={'text'}
                                    size={'large'}
                                    disableElevation
                                    disableRipple>
                                    {translate('buttons.explore')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                                         alt={'long-arrow'}/>
                                </GButton>
                            </CardContent>
                        </ReviewCard>
                    </Grid>)}
                </Grid>
            </Grid>
        </Grid>
    </>;
}

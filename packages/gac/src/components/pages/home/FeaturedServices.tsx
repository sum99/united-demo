import React, { useRef } from 'react';
import { Box, BoxOwnProps, Theme } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Grid from '@mui/material/Grid';
import FlightIcon from '@mui/icons-material/Flight';
import GAnimatedHeader from 'gac/src/components/elements/GAnimatedHeader/GAnimatedHeader';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import GButton from 'gac/src/components/elements/GButton/GButton';
import {
  CardContent, CardMedia, Stack, useMediaQuery,
} from '@mui/material';
import Image from 'next/image';
import { styled } from '@/theme/proxy/style';
import Card from '@mui/material/Card';
import { featuredServices } from 'gac/src/lib/services';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { translate } from '@/lib/i18n';
import { useTheme } from '@mui/material/styles';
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
  cursor: 'pointer',
  ':hover': {
    a: {
      display: 'inline-block',
    },
  },
}));

export default function FeaturedServices(props: BoxOwnProps) {
  const swiperRef = useRef(null);
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));

  return (
        <Box
            sx={{
              height: '590px',
              backgroundBlendMode: 'overlay',
              backgroundSize: 'cover',
              position: 'relative',
              width: '100%',
              backgroundImage: 'url("/sample/featured-bg.png")',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: `${theme.palette.primary.main}cc`,
              },
            }}
            {...props}
        >
            <Box sx={{
              padding: '6% 10% 0 10%',
              position: 'relative',
            }}>
                <Grid container mb={7}>
                    <Grid item md={10}>
                        <GAnimatedHeader>
                            <CsTypography size={'large'} weight={'bold'} color={'white.main'}>
                                home.featured_services
                            </CsTypography>
                            <Box mb={2}/>
                            <CsTypography component={'div'} size={'regular'} color={'white.main'}>
                                <FlightIcon
                                    sx={{
                                      verticalAlign: 'bottom',
                                      mx: 3,
                                      transform: 'rotate(40deg)',
                                      color: 'white.main',
                                    }}
                                />
                                ----------
                            </CsTypography>
                        </GAnimatedHeader>
                    </Grid>
                    <Grid item md={2} textAlign={'right'}>
                        <Stack direction={'row-reverse'} spacing={4}>
                            <Box>
                                <GButton sx={{ width: '3rem' }} color={'secondary'}
                                         onClick={() => swiperRef.current?.slideNext()}>
                                    <ArrowForwardIcon color={'white'}/>
                                </GButton>
                            </Box>
                            <Box>
                                <GButton sx={{ width: '3rem' }} color={'secondary'}
                                         onClick={() => swiperRef.current?.slidePrev()}>
                                    <ArrowBackIcon color={'white'}/>
                                </GButton>
                            </Box>
                        </Stack>
                    </Grid>
                </Grid>
                <Swiper
                    onBeforeInit={(swiper) => {
                      swiperRef.current = swiper;
                    }}
                    modules={[Autoplay, Pagination, Navigation]}
                    pagination={{ clickable: true }}
                    slidesPerView={matchDownMd ? 1 : 4}
                    spaceBetween={30}
                    autoplay={{
                      delay: 2000,
                      pauseOnMouseEnter: true,
                      disableOnInteraction: false,
                    }}
                    loop
                >
                    {featuredServices.map((service, index) => (
                        <SwiperSlide key={index}>
                            <ReviewCard variant={'outlined'}>
                                <CardMedia sx={{ height: 'inherit' }} image={service.imageUrl} title={service.title}/>
                                <CardContent
                                    sx={{
                                      position: 'absolute',
                                      bottom: 0,
                                      backgroundColor: 'white.main',
                                      p: '0!important',
                                      mx: 5,
                                      borderTopRightRadius: '10px',
                                      borderTopLeftRadius: '10px',
                                      width: 'fill-available',
                                      textAlign: 'center',
                                    }}
                                >
                                    <CsTypography size={'small'} weight={'bold'}>
                                        {service.title}
                                    </CsTypography><br/>
                                    <GButton
                                        href={`/services/${service.title?.toLowerCase()
                                          .replace(/ /g, '_')}`}
                                        variant={'text'}
                                        size={'large'}
                                        disableElevation
                                        disableRipple
                                        sx={{ display: 'none' }}>
                                        {translate('buttons.explore')}<Box component={'span'} mr={3}/>
                                        <Image src={LongArrow} alt={'long-arrow'}/>
                                    </GButton>
                                </CardContent>
                            </ReviewCard>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Box>
        </Box>
  );
}

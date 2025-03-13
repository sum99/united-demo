import React from 'react';
import { Box, BoxOwnProps, Theme } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Grid from '@mui/material/Grid';
import FlightIcon from '@mui/icons-material/Flight';
import GAnimatedHeader from 'gac/src/components/elements/GAnimatedHeader/GAnimatedHeader';
import 'swiper/css';
import 'swiper/css/autoplay';
import { styled } from '@/theme/proxy/style';
import Card from '@mui/material/Card';
import { motion, Variants } from 'framer-motion';
import { CardContent, useMediaQuery } from '@mui/material';
import AppsIcon from '@mui/icons-material/Apps';
import GroupsIcon from '@mui/icons-material/Groups';
import TurnedInIcon from '@mui/icons-material/TurnedIn';
import EqualizerIcon from '@mui/icons-material/Equalizer';
import Image from 'next/image';
import GButton from 'gac/src/components/elements/GButton/GButton';
import { translate } from '@/lib/i18n';
import { useTheme } from '@mui/material/styles';
import LongArrow from '../../../../public/icons/long-arrow.svg';

const ReviewCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  position: 'relative',
  border: '0',
  background: theme.palette.primary.main,
  borderRadius: '10px',
  padding: '0px',
  height: '230px',
  textAlign: 'center',
  cursor: 'pointer',
  '*': {
    color: '#fff',
  },
  ':hover': {
    background: theme.palette.secondary.main,
  },
}));
const items = [
  {
    icon: <AppsIcon fontSize="large"/>,
    title: translate('home.technology.omni_api.title'),
    description: translate('home.technology.omni_api.description'),
  },
  {
    icon: <GroupsIcon fontSize="large"/>,
    title: translate('home.technology.agent_portal.title'),
    description: translate('home.technology.agent_portal.description'),
  },
  {
    icon: <TurnedInIcon fontSize="large"/>,
    title: translate('home.technology.white_label.title'),
    description: translate('home.technology.white_label.description'),
  },
  {
    icon: <EqualizerIcon fontSize="large"/>,
    title: translate('home.technology.sales_dashboard.title'),
    description: translate('home.technology.sales_dashboard.description'),
  },
];
const container: Variants = {
  offscreen: {
    scale: 0,
  },
  onscreen: (index: number) => ({
    scale: 1,
    transition: {
      duration: 0.6,
      delay: index * 0.2, // Calculate delay based on item index
    },
  }),
};
export default function OurVision(props: BoxOwnProps) {
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));
  return (
        <Box mt={20} {...props}>
            <Grid container spacing={5}>
                <Grid item md={4}>

                    <GAnimatedHeader>
                        <CsTypography size={'large'} weight={'bold'} color={'secondary.main'}>
                            home.vision.headline
                        </CsTypography>
                        <Box mb={2}/>

                        <CsTypography weight={'bold'} color={'secondary'}>
                            home.vision.description
                        </CsTypography>
                        <Box mb={2}/>
                        <CsTypography component={'div'} size={'regular'} color={'secondary.main'}>
                            <FlightIcon
                                sx={{
                                  verticalAlign: 'bottom',
                                  mx: 3,
                                  transform: 'rotate(40deg)',
                                  color: 'secondary.main',
                                }}
                            />
                            ----------
                        </CsTypography>
                    </GAnimatedHeader>
                    <Box mb={2}/>
                    <CsTypography lineHeight={'30px'}>
                        home.vision.details
                    </CsTypography>
                    <Box mb={4}/>
                    <GButton
                        href={'/about-us'}
                        noHover
                        size={'large'}
                        disableElevation
                        disableRipple>
                        {translate('learn_more')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                        alt={'long-arrow'}/>
                    </GButton>
                </Grid>
                <Grid item md={8}>
                    <Grid container>
                        {items.map((item, index) => (
                            <Grid key={index} md={6} sm={12} xs={12} item>
                                <motion.div
                                    initial="offscreen"
                                    whileInView="onscreen"
                                    variants={container}
                                    custom={index}
                                    style={{ marginBottom: '30px' }}
                                    viewport={{ once: true }}
                                >
                                    <ReviewCard variant="outlined" sx={{ mr: matchDownMd ? 0 : '30px' }}>
                                        <CardContent>
                                            <CsTypography color={'secondary.main'}>{item.icon}</CsTypography>
                                            <Box mb={4}/>
                                            <CsTypography weight={'bold'} size={'smaller'}>
                                                {item.title}
                                            </CsTypography>
                                            <Box mb={4}/>
                                            <CsTypography lineHeight={'30px'}>{item.description}</CsTypography>
                                        </CardContent>
                                    </ReviewCard>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>
        </Box>
  );
}

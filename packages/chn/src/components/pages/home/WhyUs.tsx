import { Box, CardContent, useMediaQuery } from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import FlightIcon from '@mui/icons-material/Flight';
import Grid from '@mui/material/Grid';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import SettingsIcon from '@mui/icons-material/Settings';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import React from 'react';
import { styled } from '@/theme/proxy/style';
import Card from '@mui/material/Card';
import { Theme } from '@mui/system';
import { motion, Variants } from 'framer-motion';
import GAnimatedHeader from 'gac/src/components/elements/GAnimatedHeader/GAnimatedHeader';
import { translate } from '@/lib/i18n';
import { useTheme } from '@mui/material/styles';

const ReviewCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  border: `5px solid ${theme.palette.primary.main}`,
  background: theme.palette.primary.main,
  borderRadius: '24px',
  padding: '20px',
  lineHeight: '2',
  height: '500px',
  color: '#fff',
  textAlign: 'center',
  cursor: 'pointer',
  '*': {
    color: '#fff',
  },
  ':hover': {
    border: `5px solid ${theme.palette.secondary.main}`,
    color:theme.palette.secondary.main
  },
}));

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

const items = [
  {
    icon: <LocationOnIcon fontSize="large" color={'secondary'}/>,
    title: translate('home.why_choose_us.seamless_travel'),
    description: ('home.why_choose_us.seamless_travel_description'),
  },
  {
    icon: <MonetizationOnIcon fontSize="large" color={'secondary'}/>,
    title: translate('home.why_choose_us.deals'),
    description: translate('home.why_choose_us.deals_description'),
  },
  {
    icon: <SettingsIcon fontSize="large" color={'secondary'}/>,
    title: translate('home.why_choose_us.personalized_services'),
    description: translate('home.why_choose_us.personalized_services_description'),
  },
  {
    icon: <ChatBubbleIcon fontSize="large" color={'secondary'}/>,
    title: translate('home.why_choose_us.support'),
    description: <CsTypography><CsTypography>home.why_choose_us.support_description</CsTypography> <br/>
            US: +1-866-662-4952 <br/>
            UK: +44-8000-124-007 <br/>
            IN: +91-000-800-919-0604</CsTypography>,
  },
];

export default function WhyUs() {
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));
  return <>
        <Box textAlign={'center'} mb={15}>
            <GAnimatedHeader>
                <CsTypography size={'large'} weight={'bold'}
                              color={'secondary.main'}>home.why_choose_us.title</CsTypography>
                <Box mb={2}/>
                <CsTypography component={'div'} color={'primary'} size={'regular'}>
                    ----------
                    <FlightIcon sx={{
                      verticalAlign: 'bottom', mx: 3, transform: 'rotate(40deg)', color: 'secondary.main',
                    }}/>
                    ----------
                </CsTypography>
            </GAnimatedHeader>

        </Box>
        <Grid container>
            <Grid container spacing={2}>
                <Grid container spacing={3}>
                    {items.map((item, index) => (
                        <Grid key={index} md={3} sm={12} item>
                            <motion.div
                                initial="offscreen"
                                whileInView="onscreen"
                                variants={container}
                                custom={index}
                                style={{ marginBottom: '30px', }}
                                viewport={{ once: true }}
                            >
                                <ReviewCard variant="outlined" sx={{ mr: matchDownMd ? 0 : '30px' }}>
                                    <CardContent>
                                        <div style={{ color: 'white.main' }}>{item.icon}</div>
                                        <CsTypography size={'smallish'} weight={'bold'}>
                                            {item.title}
                                            
                                        </CsTypography>
                                        <Box mt={2}/>
                                        <CsTypography lineHeight={'1.5'}>{item.description}</CsTypography>
                                    </CardContent>
                                </ReviewCard>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Grid>
        </Grid>
    </>;
}

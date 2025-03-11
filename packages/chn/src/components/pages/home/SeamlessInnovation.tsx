import React from 'react';
import { Box, BoxOwnProps } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import FlightIcon from '@mui/icons-material/Flight';
import GButton from 'gac/src/components/elements/GButton/GButton';
import { motion, Variants } from 'framer-motion';
import GAnimatedHeader from 'gac/src/components/elements/GAnimatedHeader/GAnimatedHeader';
import { translate } from '@/lib/i18n';
import Seamless1 from '../../../../public/sample/seamless1.png';
import Seamless2 from '../../../../public/sample/seamless2.png';
import LongArrow from '../../../../public/icons/long-arrow.svg';

const img1: Variants = {
  offscreen: {
    opacity: 0,
    x: -100,
    transition: {
      duration: 0.2,
    },
  },
  onscreen: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 30,
      mass: 1,
      delay: 0,
    },
  },
};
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
export default function SeamlessInnovation(props: BoxOwnProps) {
  return <Box sx={{
    height: '770px',
    overflow: 'hidden',
    backgroundBlendMode: 'overlay',
    backgroundSize: 'cover',
    position: 'relative',
    width: '100%',
    backgroundImage: 'url("/sample/seamless.png")',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(8, 76, 97, 0.97)',
    },
  }} {...props}>
        <Box sx={{ padding: '6% 10% 0 10%', position: 'relative' }}>
            <Grid container>
                <Grid item md={6}>
                    <Box my={40}>
                        <GAnimatedHeader>
                            <CsTypography size={'large'} weight={'bold'} color={'primary'}>
                                gac
                            </CsTypography>
                            <Box mb={4}/>
                            <CsTypography size={'smallish'} weight={'bold'} color={'common.white'}>
                                home.vision.description
                                
                            </CsTypography>
                            <Box mb={4}/>
                            <CsTypography component={'div'} color={'primary'} size={'regular'}>
                                <FlightIcon sx={{
                                  verticalAlign: 'bottom', mr: 3, transform: 'rotate(40deg)', color: 'white.main',
                                }}/>
                                ----------
                            </CsTypography>
                            <Box mb={4}/>
                            <CsTypography color={'common.white'} lineHeight={'30px'}>
                                home.vision.details
                            </CsTypography>
                            <Box mb={4}/>
                        </GAnimatedHeader> 
                        <GButton
                            noHover
                            size={'large'}
                            disableElevation
                            disableRipple
                            sx={{
                              backgroundColor: 'transparent', 
                              border: '2px solid', 
                              borderColor: 'primary.main', 
                              color: 'primary.main', 
                              '&:hover': {
                                  backgroundColor: 'primary.main', 
                                  color: 'white.main',
                              },
                          }}
                            >
                            {translate('learn_more')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                         alt={'long-arrow'}/>
                        </GButton>
                    </Box>
                </Grid>
                <Grid item md={6} textAlign={'right'}>
                    <motion.div
                        initial="offscreen"
                        whileInView="onscreen"
                        variants={img2}
                        viewport={{ once: true }}
                        style={{ marginBottom: '30px' }}
                    >
                        <Image src={Seamless2} style={{ width: 'auto', height: 'auto', zIndex: 1 }} alt={'seamless2'}/>
                    </motion.div>
                    <motion.div
                        initial="offscreen"
                        whileInView="onscreen"
                        viewport={{ once: true }}
                        style={{
                          position: 'absolute',
                          top: '370px',
                          right: '500px',
                        }}
                        variants={img1}
                    >
                        <Image src={Seamless1} alt={''} width={300}/>
                    </motion.div>
                </Grid>
            </Grid>
        </Box>
    </Box>;
}

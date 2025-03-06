'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import { Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';
import Image from 'next/image';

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
                    ABOUT GAC
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{
          padding: '6% 10% 0 10%',
          position: 'relative',
        }}>
            <Grid container spacing={10}>
                <Grid item md={6} textAlign={'left'}>
                    <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'} translate={false}>
                        欢迎访问全球机场礼宾部，我们在全球范围内为您提供无缝衔接的机场体验，是您值得信赖的合作伙伴。
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'} translate={false}>
                        我们与中国行业领先的航空产品、包机、旅游和签证服务供应商真旅集团合作，共同为中国旅客重新定义机场旅客服务。
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        我们携手共进，打造中国领先的优质机场服务供应商，并为全球1000多家机场提供服务。
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        在全球机场礼宾部，您可以收获全方位服务，包括接待和协助，行李搬运，休息室安排，VIP服务以及30多种其他的旅行解决方案。
                    </CsTypography>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
                </Grid>
            </Grid>
            <Box mb={5}/>
            <Grid container spacing={10}>
                <Grid item md={6} textAlign={'right'}>
                    <Image src={'/sample/about-1.png'} alt={''} height={500} width={500}/>
                </Grid>
                <Grid item md={6} textAlign={'left'}>
                    <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'}>
                        随着以中文为核心的客运服务的推出，我们致力于提升中国旅客出国旅行的体验。
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        专业的中文支持团队提供实时航班跟踪和指引，确保旅客在国家机场无阻通行。
                    </CsTypography>
                    <Box mb={3}/>
                    <CsTypography size={'extraSmall'} color={'black.dark'}>
                        对于抵达中国和在中国旅行的旅客，我们的服务覆盖了所有主要的中国机场，为入境旅客提供无与伦比的服务体验。

                        与真旅一起，我们将前沿创新与对中国旅行特点的深刻理解相结合，致力于将机场旅客服务提升至新的高度。

                    </CsTypography>
                </Grid>
            </Grid>
        </Box>
        <Footer mt={30}/>
    </>;
}

'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import { Box, Typography } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Partners from 'gac/src/components/pages/home/Partners';
import { translate } from '@/lib/i18n';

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
                    Partnerships
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{
          padding: '6% 10% 0 10%',
          position: 'relative',
        }}>
            <Box sx={{ marginBottom: 10 }}>
                <Typography paragraph>
                   {translate("partnerships.united_experience")}
                </Typography>
                <Typography paragraph>
                {translate("partnerships.international_partners")}
                </Typography>
                <Typography paragraph>
                {translate("partnerships.financial_partners")}
                </Typography>
                <Typography paragraph>
                {translate("partnerships.technology_support")}
                </Typography>
            </Box>

            <Partners/>

        </Box>
        <Footer mt={30}/>
    </>;
}

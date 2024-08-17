'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import { Box, Typography } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Partners from 'gac/src/components/pages/home/Partners';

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
                    We have been operating the United Signature Service on behalf of United Airlines for years and have
                    supported their partnerships through package deals with Marriot and helicopter companies, as well as
                    organized pop-up services for their major sponsored events.
                </Typography>
                <Typography paragraph>
                    We have also done similar arrangements for international services for Emirates, as well as partnered
                    with a multitude of travel companies and associations, providing services across the globe through
                    our travel agent network.
                </Typography>
                <Typography paragraph>
                    Furthermore, we have worked with card providers, financial institutions and banks, providing
                    passenger services to their members.
                </Typography>
                <Typography paragraph>
                    Our partnerships are fulfilled by our state-of-the-art technology, dedicated 24/7 support team and
                    personalized account management.
                </Typography>
            </Box>

            <Partners/>

        </Box>
        <Footer mt={30}/>
    </>;
}

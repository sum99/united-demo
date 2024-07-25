'use client';

import { Box, CardContent } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Footer from 'gac/src/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import Grid from '@mui/material/Grid';
import TicketComponent from 'gac/src/components/pages/cart/TicketComponent';
import SwapVerticalCircleIcon from '@mui/icons-material/SwapVerticalCircle';
import OrderSummary from 'gac/src/components/pages/cart/OrderSummary/OrderSummary';
import { JourneyType } from '@/types/booking';

const orderDetails = {
  flightNumber: 'UA492',
  origin: 'SNA',
  destination: 'CLT',
  duration: '4h45m',
  departureTime: '9:15 PM',
  departureDate: 'Apr 10 2024',
  fare: 465,
  services: {
    origin: {
      meetAndAssist: 200,
      porterService: 123,
    },
    destination: {
      meetAndAssist: 175,
    },
  },
};

const flightDetails = {
  departureAirport: 'SNA',
  departureCity: 'Santa Ana',
  departureTime: '9:15 PM',
  departureDate: 'Apr 10 2024',
  arrivalAirport: 'SNA',
  arrivalCity: 'Santa Ana',
  arrivalTime: '9:15 PM',
  arrivalDate: 'Apr 10 2024',
  flightDuration: '4h45m',
  flightNumber: 'UA492',
  passengerCount: {
    adults: 1,
    children: 0,
    infants: 0,
    bags: 1,
  },
  departureServices: ['Meet & Assist', 'Porter Service'],
  arrivalServices: ['Meet & Assist'],
};

const PaddedBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: '60px 10% 60px 10%',
}));

export default function Cart() {
  const [journeys, setJourneys] = useState<JourneyType[]>([]);

  const handleRefresh = () => {
    const currentJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
    setJourneys([]);

    setTimeout(() => {
      setJourneys(currentJourneys);
    }, 100);
  };

  useEffect(() => {
    handleRefresh();
  }, []);

  return <div style={{
    width: '100%',
    height: '100%',
  }}>
        <Box sx={{
          height: '50vh',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'relative',
          width: '100%',
          backgroundImage: 'url("/sample/cart.png")',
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
                <CsTypography
                    size={'giant'}
                    color={'white.main'}
                    weight={'bold'}
                    textAlign={'center'}
                    component={'div'}>
                    cart
                </CsTypography>
            </Box>
        </Box>
        <PaddedBox sx={{ backgroundColor: '#E7EEF0' }}>

            {!journeys.length
              ? <CsTypography size={'large'} textAlign={'center'} component={'div'}>Your Cart is Empty</CsTypography>
              : <Grid container spacing={2}>
                    <Grid md={8} item>
                        <CardContent sx={{ p: '2.5rem!important' }}>
                            <Box mb={5}>
                                <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'}>
                                    headings.itinerary
                                </CsTypography>
                            </Box>

                            {journeys.map((journey) => <>
                                <TicketComponent journey={journey} onRefresh={handleRefresh}/>
                                <Box
                                    borderTop={'dotted 2px'}
                                    position={'relative'}
                                    height={'0px'}
                                    my={10}
                                    mx={1}
                                >
                                    {journey.stops.arrival.connection && <SwapVerticalCircleIcon
                                        fontSize={'large'}
                                        color={'secondary'}
                                        sx={{
                                          verticalAlign: 'bottom',
                                          bottom: '-0.5em',
                                          position: 'absolute',
                                          zIndex: 5,
                                          backgroundColor: 'white.main',
                                          borderRadius: '50%',
                                          cursor: 'pointer',
                                          left: 'calc(50% - 0.5em)',
                                        }}
                                    />}
                                </Box>
                            </>)}

                        </CardContent>
                    </Grid>
                    <Grid md={4} item>
                        <OrderSummary journeys={journeys} isValid={true}/>
                    </Grid>
                </Grid>}
        </PaddedBox>
        <Footer/>
    </div>;
}

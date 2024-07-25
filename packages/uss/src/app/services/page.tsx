'use client';

import React, { useEffect, useState } from 'react';
import Footer from 'gac/src/components/pages/home/Footer';
import {
  Box, Divider, ImageListItem as MuiImageListItem, li,
} from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import { AccordionProps } from '@mui/material/Accordion';
import styled from '@mui/material/styles/styled';
import Grid from '@mui/material/Grid';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import ImageList from '@mui/material/ImageList';

const ImageListItem = styled((props: AccordionProps) => (
    <MuiImageListItem disableGutters elevation={0} square {...props} />
))(() => ({
  cursor: 'pointer',
  '&:hover': {
    '& .serviceHover': {
      display: 'inline-block',
    },
    '& .serviceTitle': {
      display: 'none',
    },
  },
}));

const services = [
  {
    id: 1,
    title: 'VIP Meet & Assist',
    imageUrl: '/service_image/meet_&_assist.jpg',
    description: <div>
            <CsTypography size="small" weight={'bold'} gutterBottom>
                VIP Meet & Assist
            </CsTypography>
            <Divider sx={{ marginBottom: 2 }}/>

            <CsTypography size={'small'} color={'primary'}>
                Departure Service
            </CsTypography>
            <CsTypography variant="small" paragraph>
                Your United Signature Service concierge will:
            </CsTypography>
            <ul>
                <li><CsTypography variant="small">Meet you curbside or at a designated point of arrival</CsTypography>
                </li>
                <li><CsTypography variant="small">Monitor your flight</CsTypography></li>
                <li><CsTypography variant="small">Assist with priority check-in</CsTypography></li>
                <li><CsTypography variant="small">Expedite security screening through the Premier Access® lane (where
                    available)</CsTypography></li>
                <li><CsTypography variant="small">Arrange United Club access (United Club access is not available
                    outside of USA)</CsTypography></li>
                <li><CsTypography variant="small">Guide you to your departure gate</CsTypography></li>
                <li><CsTypography variant="small">Coordinate special requests</CsTypography></li>
                <li><CsTypography variant="small">Help you rebook or reschedule travel if your flight is delayed or
                    canceled</CsTypography></li>
                <li><CsTypography variant="small">Provide language assistance (if requested at the time of
                    booking)</CsTypography></li>
            </ul>

            <CsTypography size={'small'} color={'primary'}>
                Connection Service
            </CsTypography>
            <CsTypography variant="small" paragraph>
                Your United Signature Service concierge will:
            </CsTypography>
            <ul>
                <li><CsTypography variant="small">Monitor your flight</CsTypography></li>
                <li><CsTypography variant="small">Meet you at the jet bridge (or at another designated
                    point)</CsTypography></li>
                <li><CsTypography variant="small">Assist with terminal transfers</CsTypography></li>
                <li><CsTypography variant="small">Arrange United Club access (United Club access is not available
                    outside of USA)</CsTypography></li>
                <li><CsTypography variant="small">Guide you to your departure gate</CsTypography></li>
                <li><CsTypography variant="small">Coordinate special requests</CsTypography></li>
                <li><CsTypography variant="small">Help you rebook or reschedule travel if your flight is delayed or
                    canceled</CsTypography></li>
                <li><CsTypography variant="small">Provide language assistance (if requested at the time of
                    booking)</CsTypography></li>
            </ul>

            <CsTypography size={'small'} color={'primary'}>
                Arrival Service
            </CsTypography>
            <CsTypography variant="small" paragraph>
                Your United Signature Service concierge will:
            </CsTypography>
            <ul>
                <li><CsTypography variant="small">Monitor your flight</CsTypography></li>
                <li><CsTypography variant="small">Meet you at the jet bridge (or at another designated
                    point)</CsTypography></li>
                <li><CsTypography variant="small">Arrange United Club access (United Club access is not available
                    outside of USA)</CsTypography></li>
                <li><CsTypography variant="small">Assist with terminal transfers</CsTypography></li>
                <li><CsTypography variant="small">Coordinate with prearranged transportation (optional)</CsTypography>
                </li>
                <li><CsTypography variant="small">Guide you to your preferred mode of transportation</CsTypography></li>
                <li><CsTypography variant="small">Provide language assistance (if requested at the time of
                    booking)</CsTypography></li>
            </ul>
        </div>,
  },
  {
    id: 2,
    title: 'Executive Car Transfer',
    imageUrl: '/service_image/car_transfer.jpg',
    description: <Box>
            <CsTypography size="small" weight={'bold'} gutterBottom>
                Executive car transfer
            </CsTypography>
            <CsTypography variant="small" paragraph>
                We can arrange inter-terminal transfers plus private transportation to and from the city center. With a
                wide
                range of executive cars to choose from, we can ensure that your journey continues from the airport
                without
                interruption.
            </CsTypography>
        </Box>,
  },
  {
    id: 3,
    title: 'Access to United Club℠ locations',
    imageUrl: '/service_image/united_club.png',
    description: <Box>
            <CsTypography size="small" weight={'bold'} gutterBottom>
                Access to United Club℠ locations
            </CsTypography>
            <CsTypography variant="small" paragraph>
                Passengers may access the United Club in US locations with United Signature Service, regardless of the
                ticketed class of service. you can relax while you wait for your flight. This is a great way to escape
                the
                noise and activity of the airport. United Club access is currently included in the base price for
                domestic
                greets in US airports*.
            </CsTypography>
            <CsTypography variant="small" paragraph> *subject to availability </CsTypography>
        </Box>,
  },
  {
    id: 4,
    title: 'Hotel bookings ',
    imageUrl: '/service_image/hotel_bookings.jpg',
    description: <Box>
            <CsTypography size="small" weight={'bold'} gutterBottom>
                Hotel bookings
            </CsTypography>
            <CsTypography variant="small" paragraph>
                Staying at a hotel near the airport the night before your flight can help reduce travel time to the
                airport and help ease any additional travel anxiety. Let us know what you’re looking for, and we can
                arrange accommodations for you.
            </CsTypography>
        </Box>,
  },
  {
    id: 5,
    title: 'Personal shopper services',
    imageUrl: '/service_image/shopper_service.jpg',
    description: <Box>
            <CsTypography size="small" weight={'bold'} gutterBottom>
                Personal shopper services
            </CsTypography>
            <CsTypography variant="small" paragraph>All of our concierges know their respective airports inside and out.
                Whether you need assistance in finding a particular type of shop or want something purchased for you
                while you unwind, our exclusive personal shopper service will take care of it.
            </CsTypography>
        </Box>,
  },
  {
    id: 6,
    title: 'Gift services',
    imageUrl: '/service_image/gift_service.jpg',
    description: <Box>
            <CsTypography size="small" weight={'bold'} gutterBottom>
                Gift services
            </CsTypography>
            <CsTypography variant="small" paragraph>We can arrange for a number of items, including but not limited to
                flowers and chocolates, to be purchased and ready for you when you meet your United Signature Service
                concierge.
            </CsTypography>
        </Box>,
  },
  {
    id: 7,
    title: 'Airport courier service',
    imageUrl: '/service_image/courier.jpg',
    description: <Box>
            <CsTypography size="small" weight={'bold'} gutterBottom>
                Airport courier service
            </CsTypography>
            <CsTypography variant="small" paragraph>If you would like to ship a package or an item that cannot be
                carried on board, we can arrange an airport courier service for you to ensure that your items arrive at
                their destination safely and on time.
            </CsTypography>
        </Box>,
  },
];
export default function Booking() {
  const [selectedService, setSelectedService] = useState<any>({});

  const handleAdd = (item: any) => {
    setSelectedService(item);
  };

  useEffect(() => {
    setSelectedService(services[0]);
  }, []);

  return <>
        <Box sx={{
          height: '100vh',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'fixed',
          width: '100%',
          backgroundImage: 'url("/sample/service-bg.jpg")',
          '&::before': {
            content: '""',
            position: 'fixed',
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
              height: '100%;',
              width: '100%',
            }}>

            </Box>
        </Box>
        <Header/>
        <Box mt={10} sx={{ padding: '30px 10% 0 10%', position: 'relative', zIndex: '1000' }}>

            <Grid container spacing={8}>
                <Grid md={6} item>
                    <Box sx={{
                      borderBottom: 'solid 2px', borderColor: '#005daa', display: 'inline-block', pb: '1rem',
                    }}>
                        <CsTypography size={'medium'} weight={'bold'} textTransform={'underline'} color={'white.main'}>
                            Concierge services
                        </CsTypography>
                    </Box>
                    <br/><br/>
                    <CsTypography color={'white.main'}>
                        We can provide a luxury concierge service to make your journey through the airport and beyond
                        stress-free and as relaxing as possible. The following service options are available at 21
                        airports (6 US airports and 15 international airports):
                    </CsTypography><br/><br/>
                    <CsTypography color={'white.main'}>Chicago O’Hare, New York/Newark,San Francisco,Houston, Los
                        Angeles, London Heathrow, Frankfurt, Munich, Paris, Melbourne, Sydney, Hong Kong, Beijing
                        Capital, Ben Gurion, Leonardo Da Vinci,Malpensa, Berlin-Tegel, George Bush, Dulles, LaGuardia,
                        Toronto, Amsterdam and Tel Aviv
                    </CsTypography><br/><br/>

                    <ImageList cols={3} rowHeight={300} gap={20}>
                        {services.map((item) => (
                            <ImageListItem key={item.imageUrl}
                                           onClick={() => handleAdd(item)}
                                           sx={{
                                             overflow: 'hidden',
                                             borderRadius: 2.5,
                                             width: '100%',
                                             aspectRatio: '1 / 1',
                                             height: 'auto!important',
                                           }}>
                                <Image
                                    src={item.imageUrl}
                                    alt={item.title}
                                    style={{ objectFit: 'cover' }}
                                    fill
                                />
                                <Box
                                    className={'serviceHover'}
                                    sx={{
                                      display: selectedService?.id === item.id ? 'inline-block' : 'none',
                                      height: '100%',
                                      width: '100%',
                                      position: 'absolute',
                                      textAlign: 'center',
                                      backgroundColor: 'rgba(8, 76, 97, 0.95)',
                                      padding: 2,
                                      zIndex: 5,
                                    }}>
                                    <Box sx={{
                                      height: '100%',
                                      width: '100%',
                                      border: 'solid 1px',
                                      borderColor: 'primary.main',
                                      paddingTop: '40%',
                                      borderRadius: '10px!important',
                                    }}>

                                        <Box/>
                                        <CsTypography size={'small'} weight={'bold'} color={'white.main'}>
                                            {item.title}
                                        </CsTypography>
                                        <Box/>
                                    </Box>

                                </Box>
                                <ImageListItemBar
                                    className={'serviceTitle'}
                                    sx={{
                                      background: 'linear-gradient(0deg, #000000 0%, rgba(0, 0, 0, 0) 55%)',
                                      height: '100%',
                                      display: selectedService?.id === item.id ? 'none' : 'inline-block',
                                    }}
                                    title={<CsTypography style={{ marginTop: '80%' }} textAlign={'center'}
                                                         component={'div'} size={'small'}
                                                         weight={'bold'}>
                                        <CsTypography color={'white.main'}>{item.title}</CsTypography>

                                    </CsTypography>}/>
                            </ImageListItem>
                        ))}
                    </ImageList>

                </Grid>
                <Grid md={6} item>
                    <Paper sx={{ p: 5, mb: 5 }}>
                        {selectedService.description}
                        <br/><br/>
                    </Paper>
                </Grid>
            </Grid>

        </Box>
        <Footer mt={30}/>
    </>;
}

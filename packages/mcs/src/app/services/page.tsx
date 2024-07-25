'use client';

import React from 'react';
import Footer from 'gac/src/components/pages/home/Footer';
import { AccordionDetails, Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import MuiAccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary';
import styled from '@mui/material/styles/styled';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Grid from '@mui/material/Grid';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';

const Accordion = styled((props: AccordionProps) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&::before': {
    display: 'none',
  },
}));

const AccordionSummary = styled((props: AccordionSummaryProps) => (
    <MuiAccordionSummary
        expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }}/>}
        {...props}
    />
))(({ theme }) => ({
  backgroundColor:
        theme.palette.mode === 'dark'
          ? 'rgba(255, 255, 255, .05)'
          : 'rgba(0, 0, 0, .03)',
  flexDirection: 'row-reverse',
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(90deg)',
  },
  '& .MuiAccordionSummary-content': {
    marginLeft: theme.spacing(1),
  },
}));

export default function Booking() {
  return <>
        <Box sx={{
          height: '100vh',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'fixed',
          width: '100%',
          backgroundImage: 'image-set("/sample/home-background/home-background.webp" type("image/webp"),"/sample/home-background/home-background.avif" type("image/avif"), "/sample/home-background/home-background.png" type("image/png") )',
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
        <Box sx={{ padding: '3% 10% 0 10%', position: 'relative' }}>

            <CsTypography weight={'bold'} size={'medium'} color={'white.main'}>
                Our Services
            </CsTypography>
            <Box mb={5}/>
            <CsTypography weight={'bold'} size={'small'} color={'white.main'}>
                Your Journey, Your Way.
            </CsTypography>
            <Box mb={5}/>
            <CsTypography size={'small'} color={'white.main'}>
                With a network of over 700 airports globally, we can provide you with a substantial range of luxury
                concierge services to make your journey through the airport and beyond as stress free and relaxing as
                possible.
            </CsTypography>
            <Box mb={5}/>
            <CsTypography size={'small'} color={'white.main'}>
                Please click on one of the services below to find out more
            </CsTypography>
            <Box mb={3}/>

            {/* Executive Car Transfers / Limousine Service */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">VIP Meet & Assist</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <div><strong>ARRIVAL SERVICES</strong></div>
                    <div>
                        <p>Mastercard cardholder(s) are assisted through the airport and with all aspects of their
                            arrival process, from the plane to their car/driver. Arrival experience includes:</p>
                        <ol>
                            <li>
                                <p>Met at the end of the jet bridge/arrivals gate (for Airside Meet and Greet services)
                                    or in the arrivals hall (for landside confirmed services) by their concierge greeter
                                    who will be holding pre-arranged signage for easy identification.</p>
                            </li>
                            <li>
                                <p>Assisted with any Visas or other documentation</p>
                            </li>
                            <li>
                                <p>Assisted and escorted through &ldquo;fast track&rdquo; immigration (subject to
                                    airport availability)</p>
                            </li>
                            <li>
                                <p>Escorted to their chosen means of transportation in the Terminal or curb-side</p>
                            </li>
                        </ol>
                        <p>Please note that all services can be tailored per the cardholder&rsquo;s request.</p>
                        <p><strong>DEPARTURE SERVICES</strong></p>
                        <p>Mastercard cardholders are assisted through the airport with all aspects of their departure
                            service, from the moment they arrive at the airport until the flight is airborne. Departure
                            experience includes:</p>
                        <ol>
                            <li>
                                <p>Met curb-side by a concierge greeter (if you wish to have baggage assistance included
                                    this is available as an add-on during your booking process)</p>
                            </li>
                            <li>
                                <p>Escorted to Airline Desk for check-in (Pre-check in service, subject to airline, with
                                    preferred seats arranged)</p>
                            </li>
                            <li>
                                <p>Expedited though all check-in and security processes (subject to airport
                                    availability)</p>
                            </li>
                            <li>
                                <p>Escorted to the aircraft gate</p>
                            </li>
                        </ol>
                        <p>Please note that all services can be tailored per the cardholder&rsquo;s request.</p>
                        <p><strong>CONNECTING FLIGHT SERVICES</strong></p>
                        <p>Mastercard cardholders are assisted with all aspects of their transit service &ndash; from
                            the moment they land from one flight until the time they are airborne on the next.
                            Connecting flight experience includes:</p>
                        <ol>
                            <li>
                                <p>Met at the end of the jet bridge/arrivals gate (for Airside Meet and Greet services)
                                    or in the arrivals hall (for landside confirmed services) by their concierge greeter
                                    who will be holding pre-arranged signage for easy identification.</p>
                            </li>
                            <li>
                                <p>Assisted with any inter-terminal airside transfers/needs</p>
                            </li>
                            <li>
                                <p>Escorted to the departure gate</p>
                            </li>
                        </ol>
                        <p>Please note that all services can be tailored per the cardholder&rsquo;s request.</p>
                    </div>
                </AccordionDetails>
            </Accordion>

            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Executive Car Transfers / Limousine Service</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Executive Cars and Multi-Purpose Vehicles - Arrange transfers within a 25 mile radius
                                via booking platform.
                            </CsTypography>
                            <CsTypography variant="body1">
                                Limousine Services - Contact us for booking.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Lounge Bookings */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Lounge Bookings</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Arrange lounge access online while waiting for your flight.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Luggage Assistance / Baggage Porters */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Luggage Assistance / Baggage Porters</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Add-on service for gathering luggage from curbside to check-in or baggage reclaim to
                                vehicle.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Meeting & Conference Room Bookings */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Meeting & Conference Room Bookings</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Book meeting rooms tailored to your needs.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Hotel Booking */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Hotel Booking</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Book airport hotel accommodation.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Personal Shopper */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Personal Shopper</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Arrange for assistance with shopping or purchases.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Gift Services on Arrival */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Gift Services on Arrival</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Arrange for surprise gifts like flowers or chocolates.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Airport Courier */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Airport Courier</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Send urgent papers via airport courier service.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Airport Representation for Corporate Enterprises */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Airport Representation for Corporate Enterprises</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Enhance brand visibility at airports for special events.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* VIP Wheelchairs / PRM Service Option */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">VIP Wheelchairs / PRM Service Option</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Book wheelchair or special assistance directly with your airline.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Seating Assistance */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Seating Assistance</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Assistance in arranging preferred seating on flights.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Valet Car Parking Service */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Valet Car Parking Service</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Secure car parking arrangements at select airports.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Tarmac Transfers */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Tarmac Transfers</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Private airside transfers and tarmac transfers at select airports.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Electric Buggy */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Electric Buggy</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Add-on electric buggy service for airport transfers.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Car Park Jockey */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Car Park Jockey</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Move your car between short-term and long-term parking.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Premium Baggage Collection / Delivery */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Premium Baggage Collection / Delivery</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Arrange for premium baggage collection or delivery.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Cloak Room Service */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Cloak Room Service</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Leave items like winter coats with your concierge greeter.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Un-accompanied Minors Service */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Un-accompanied Minors Service</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                Assistance for children traveling alone through airports.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>

            {/* Train Bookings */}
            <Accordion style={{ marginBottom: '10px' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <CsTypography variant="h4">Train Bookings</CsTypography>
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container>
                        <Grid item xs={12}>
                            <CsTypography variant="body1" style={{ marginBottom: '10px' }}>
                                VIP meet and assist services for international train stations.
                            </CsTypography>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>
        </Box>
        <Footer mt={30}/>
    </>;
}

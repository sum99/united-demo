'use client';

import React from 'react';
import Footer from '@/components/pages/home/Footer';
import {
  AccordionDetails, Box, Card, CardContent,
} from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import MuiAccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary';
import styled from '@mui/material/styles/styled';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';

const Accordion = styled((props: AccordionProps) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  backgroundColor: 'transparent',
  border: `1px solid ${theme.palette.divider}`,
  marginBottom: '1rem',
  '& .MuiAccordionDetails-root': {
    backgroundColor: 'white',
  },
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
  backgroundColor: '#2d2d2d',
  color: 'white',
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
        <Box sx={{ padding: '0 5% 0 5%', position: 'relative' }}>
            <Card sx={{ p: 15, backgroundColor: '#FFFFFFB5' }}>
                <CardContent>

                    <CsTypography weight={'bold'} size={'medium'} color={'#9C7E6E'}>
                        Frequently Asked Questions
                    </CsTypography>
                    <Box mb={10}/>

                    <Accordion>
                        <AccordionSummary>
                            How can Mastercard Airport Concierge provided by GAC make a cardholder's journey better?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Global Airport Concierge offers an extensive range of services, each individually
                                designed to
                                make your airport experience smooth and stress free. Mastercard cardholders can select
                                from
                                the following services:</p>

                            <p>DEPARTURES - Cardholder is:</p>
                            <ul>
                                <li>Met at curb-side by a concierge greeter</li>
                                <li>Escorted to Airline Desk for check-in</li>
                                <li>Expedited through security processes (subject to airport availability)</li>
                                <li>Escorted to the aircraft gate</li>
                            </ul>

                            <p>ARRIVALS - Cardholder is:</p>
                            <ul>
                                <li>Met at the end of the jet bridge/arrivals gate or in the arrivals hall</li>
                                <li>Assisted with any Visas or other documentation</li>
                                <li>Expedited through the immigration process (subject to airport availability)</li>
                                <li>Assisted to baggage claim</li>
                                <li>Escorted to their chosen means of transportation</li>
                            </ul>

                            <p>CONNECTIONS – Cardholder is:</p>
                            <ul>
                                <li>Met at the end of the jet bridge/arrivals gate or in the arrivals hall</li>
                                <li>Assisted with any inter-terminal airside transfers/needs</li>
                                <li>Escorted to the aircraft gate</li>
                            </ul>

                            <p>Additionally, cardholders can contract:</p>
                            <ul>
                                <li>Luggage Assistance/Baggage Porter</li>
                                <li>Tarmac Transfers</li>
                                <li>Limousine Service/Executive Car Service</li>
                                <li>Premium Baggage Collection/delivery</li>
                                <li>Seating Assistance</li>
                                <li>Lounge Access</li>
                                <li>Hotel/meeting rooms</li>
                                <li>Valet Car Parking Service</li>
                                <li>Gift services on Arrival</li>
                                <li>Personal Shopper Service</li>
                                <li>Pre booked Airport suppliers service</li>
                                <li>Electric Buggy</li>
                                <li>Cloak Room service</li>
                                <li>Car park Jockey</li>
                                <li>Unaccompanied Minors Service</li>
                                <li>VIP Wheelchairs/PRM service option</li>
                                <li>Train bookings</li>
                            </ul>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            How do I book a Mastercard Airport Concierge service provided by GAC and how much does it
                            cost?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Booking one of our exclusive services couldn't be easier. Simply click on the 'Make A
                                Booking' option from the main menu on the left hand side of the screen and you will be
                                taken
                                to our online booking form. This form will allow you to not only choose which service
                                best
                                suits your needs but also provide you with your own bespoke instant quotation.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What kind of customer would enjoy the VIP Meet and Greet service?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>This service can help cardholders traveling on their own or with their families. It
                                allows
                                cardholders to save valuable time and energy by coordinating every aspect of their
                                airport
                                experience and is also ideal for someone who is unfamiliar with their arrival airports,
                                is
                                in need of a quick and comfortable airport journey or someone who requires assistance
                                with
                                connections on complex itineraries.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            Will the cardholder receive an e-mail confirmation of the booking?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Yes. Please explain to the cardholder to keep this confirmation safe and have a copy with
                                them on the day of their service.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What happens if they forget or lose their confirmation number?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Please contact our team on Mastercard@globalairportconcierge.com or call our 24/7
                                customer
                                support:</p>
                            <p>UK: +44 8000 124 007</p>
                            <p>USA: +1 866 662 4952</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            How does a cardholder make amendments/changes to their booking?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>If the cardholder requests changes to their booking, you must take the following 2
                                steps:</p>
                            <ol>
                                <li>Contact Global Airport Concierge and provide the customer amendment details and GAC
                                    will
                                    do everything in their power to accommodate the change. AND
                                </li>
                                <li>Send an email to operations@globalairportconcierge.com with the following
                                    information:
                                </li>
                            </ol>
                            <ul>
                                <li>Booking confirmation code provided initially</li>
                                <li>Passengers' Names</li>
                                <li>Service(s) Booked</li>
                                <li>Service Date in initial booking</li>
                            </ul>
                            <p>The subject line should read either "Amendment Request" or "Change Request". Please make
                                sure
                                to note the email as urgent if your booking is within 48 hours.</p>
                            <p>If you need to change your booking information please provide all the updated details
                                (i.e.,
                                date, time, flight information, # of guests, location, etc.)</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What happens if a cardholder needs to cancel their booking?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Please contact Mastercard Airport Concierge provided by Global Airport Concierge
                                immediately.
                                Provided the cancellation request is received no later than 48hrs before the proposed
                                date
                                of service then the cardholder will not be charged a cancellation fee and a full refund
                                will
                                be provided. Please note that for any cancellations made less than 48hrs notice, there
                                is a
                                100% charge equivalent to the full service price. More details can be found in the Terms
                                and
                                Conditions.</p>
                            <p>To cancel a booking please send an email to Mastercard@globalairportconcierge.com with
                                the
                                following information:</p>
                            <ul>
                                <li>Booking confirmation code provided for initial booking</li>
                                <li>Passenger's First and Last Names</li>
                                <li>Service Booked</li>
                                <li>Service Date in initial booking</li>
                            </ul>
                            <p>The subject line should read "Cancellation Request". Please make sure to mark the email
                                as
                                urgent if your booking is within 48 hours.</p>
                            <p>If your travel plans have changed we might be able to amend your booking. To check this
                                please provide all the updated details (i.e., date, time, flight information, # of
                                guests,
                                location, etc.)</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What if the cardholder needs to make a group booking (10+ people)?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Please contact our Sales team on sales@globalairportconcierge.com to make special
                                arrangements and provide you with your quote.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            Can children be included in my booking?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Yes. Infants up to 12 months old travel for free and children between 12 and 36 months
                                will
                                be charged at a 50% discount.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What if I am having problems making a booking on behalf of a cardholder?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>If you are having problems using our online booking form, or if you are looking to book a
                                service very close to the date of travel, please contact our team on
                                Mastercard@globalairportconcierge.com or call our 24/7 customer support:</p>
                            <p>UK: +44 8000 124 007</p>
                            <p>USA: +1 866 662 4952</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            Can I book an electric buggy service?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Please note that the availability of electric buggy services varies from airport to
                                airport.
                                If you would like to request an electric buggy service please use the special notes
                                section
                                of the booking form to inform us of this requirement and we will endeavor to arrange on
                                this
                                on your behalf where possible. Please be aware that due to the aforementioned
                                limitations we
                                cannot guarantee this service.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What if the cardholder requests special assistance (i.e., a wheelchair, etc.)?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Please note that due to airport and airline regulations GAC is unable to book these
                                services.
                                If a cardholder requires special assistance services please tell the cardholder to book
                                these directly with their airline and inform GAC in the special notes section of the
                                booking
                                form so that GAC are aware of their needs.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What if a destination the cardholder is requesting services for is not on the Global
                            Airports
                            page?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Global Airport Concierge offers services in over 700 airports worldwide. If however for
                                any
                                reason you cannot find the airport you are looking for on the network please contact us
                                and
                                we will do our best to try and accommodate your request.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            Where will the Concierge greeter meet the cardholder?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Your concierge greeter details will be sent to you up to 12 hours prior to the
                                service.</p>
                            <p>For Departing passengers: The concierge greeter will call the cardholder or the
                                cardholder's
                                driver in order to arrange a designated meeting point outside the terminal. Please make
                                sure
                                to contact your concierge greeter if you have any issues locating them.</p>
                            <p>For Arrival & Connecting passengers: The concierge greeter will usually be waiting for
                                the
                                cardholder with a name sign as they walk off the air bridge. Please note that in certain
                                airports where all passengers are required to be transported by bus immediately from the
                                aircraft to terminal, the meet and greet agent will be waiting for the cardholder inside
                                the
                                entrance to the terminal building. Otherwise a meeting point will be agreed upon by both
                                parties and the airport agent will be present at the meeting point. Please make sure to
                                contact your concierge greeter if you have any issues locating them.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What happens if I am not met at the airport by the Concierge greeter?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Concierge greeter details should have been sent to you up to 12 hours prior to your
                                service.
                                Please call or message them if you have any issues locating them.</p>
                            <p>In case you are still unable to reach your concierge greeter, please call one of the
                                below
                                numbers or email Mastercard@globalairportconcierge.com immediately so that our team can
                                resolve the situation while you are still there.</p>
                            <p>UK: +44 8000 124 007</p>
                            <p>USA: +1 866 662 4952</p>
                            <p>Please note that any service issue of this type, where no contact attempts were made by
                                the
                                cardholder or their representative at the time of the service will not be eligible for a
                                refund.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            Do I need to tip the Global Airport Concierge team member?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Absolutely not. Please do not feel you are obliged to tip a team member, however if you
                                would
                                like to do so then this is at your complete discretion.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What should I do in case of a problem with the website?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Contact the GAC Operations Support Team at operations@globalairportconcierge.com and they
                                will notify the Systems Team.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            What are Global Airport Concierge's Terms & Conditions?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>To read Global Airport Concierge's Terms & Conditions please click here</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            How do I contact Global Airport Concierge?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>Please find all of our relevant contact details on the contact us page which is
                                accessible
                                through the link in the main menu located on the left hand side of the screen.</p>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary>
                            I can't find the answer to my question?
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>If you have any further questions or are still unsure about any of details outlined in
                                this
                                FAQ's section please contact our team and they will be happy to assist you.</p>
                        </AccordionDetails>
                    </Accordion>
                </CardContent>
            </Card>

        </Box>
        <Box sx={{ position: 'relative' }}>
            <Box mb={10}/>
            <Footer mt={30}/>
        </Box>
    </>;
}

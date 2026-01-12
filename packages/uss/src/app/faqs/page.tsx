'use client';

import React from 'react';
import Footer from '@/components/pages/home/Footer';
import { AccordionDetails, Box } from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import MuiAccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary';
import styled from '@mui/material/styles/styled';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import Grid from '@mui/material/Grid';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CsLink from 'gac/src/components/elements/CsLink/CsLink';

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
  backgroundColor: '#003399A6',
  color: 'white',
  flexDirection: 'row-reverse',
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(90deg)',
  },
  '& .MuiAccordionSummary-content': {
    marginLeft: theme.spacing(1),
  },
}));
const accordionData1 = [
  {
    title: 'How do I book United Signature Service for my upcoming trip?',
    content: (
            <CsTypography>
                Click
                <CsLink href="/booking" target="_self"
                        style={{ color: '#333399' }}>
                    &nbsp;“Book your next trip”
                </CsLink>
                &nbsp;in the Home Page. Complete the online booking form and receive a price specific to your itinerary.
            </CsTypography>
    ),
  },
  {
    title: 'What happens if I forget or lose my United Signature Service confirmation number?',
    content: (
            <CsTypography>
                If you have misplaced your confirmation number, please
                <CsLink href="/contact-us" target="_self"
                        style={{ color: '#333399' }}>
                    &nbsp;contact us.
                </CsLink>
            </CsTypography>
    ),
  },
  {
    title: 'How far in advance do I need to book my United Signature Service for a trip?',
    content: <CsTypography>We recommend that you book at least 24 hours before your travel date.</CsTypography>,
  },
  {
    title: 'Can I book electric cart service?',
    content: (
            <CsTypography>
                The availability of electric cart service varies by airport. If you would like to request an electric
                cart,
                please note this in the GAC Add-ons section of your booking details.
            </CsTypography>
    ),
  },
  {
    title: 'I am having problems making a booking online. What should I do?',
    content: (
            <CsTypography>
                Email 
                <CsLink href="mailto:united@globalairportconcierge.com" target="_self"
                        style={{ color: '#333399' }}>
                    &nbsp;united@globalairportconcierge.com
                </CsLink>
                &nbsp;and one of our concierge team members can assist you.
            </CsTypography>
    ),
  },
  {
    title: 'My airport is not listed as an option. Where is this service available?',
    content: (
            <CsTypography>
                United Signature Service is currently available at Chicago O’Hare (ORD), New York/Newark (EWR), Washington
                Dulles
                International (IAD), San Francisco (SFO), Houston (IAH), Los Angeles (LAX), London Heathrow (LHR), Frankfurt
                (FRA),
                Munich (MUC), Berlin (TXL), Paris (CDG), Amsterdam (AMS), Milan (MXP), Rome (FCO), Tel Aviv (TLV),
                Beijing
                (PEK), Hong Kong (HKG), Melbourne (MEL), Sydney (SYD) and Toronto (YYZ). We are working to add more
                airports
                soon.
            </CsTypography>
    ),
  },
  {
    title: 'How do I make a group booking for United Signature Service?',
    content: (
            <CsTypography>
                For group bookings, please call us at the number listed on our
                <CsLink href="/contact-us" target="_self" style={{ color: '#333399' }}>
                    &nbsp;Contact Us
                </CsLink>
                &nbsp;page.
            </CsTypography>
    ),
  },
  {
    title: 'Can I purchase United Signature Service when I am traveling on a Star Alliance™ member airline?',
    content: <CsTypography>At this time, United Signature Service is offered for itineraries with United and United
            Express® flights.</CsTypography>,
  },
];
export default function Booking() {
  const [expanded1, setExpanded1] = React.useState<string | false>(false);
  const [expanded2, setExpanded2] = React.useState<string | false>(false);

  const handleChange1 = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded1(isExpanded ? panel : false);
  };
  const handleChange2 = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded2(isExpanded ? panel : false);
  };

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
                Frequently Asked Questions
            </CsTypography>
            <Box mb={3}/>

            <Grid container spacing={5} mb={5}>
                <Grid item md={6}>
                    {accordionData1.map((item, index) => (
                        <Accordion key={index} expanded={expanded1 === `panel${index}`} onChange={handleChange1(`panel${index}`)}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon/>} id={`panel${index + 1}-header`}>
                                <CsTypography weight={'bold'}>{item.title}</CsTypography>
                            </AccordionSummary>
                            <AccordionDetails>{item.content}</AccordionDetails>
                        </Accordion>
                    ))}
                </Grid>
                <Grid item md={6}>
                    <Accordion expanded={expanded2 === 'panel1'} onChange={handleChange2('panel1')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel1a-content"
                            id="panel1a-header"
                        >
                            <CsTypography weight={'bold'}>Can children be included in my United Signature Service
                                reservation?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                                Yes. Children 2 years of age and younger are included in your own Signature Service reservation at no extra charge. Children older than 2 years of age will be charged the full price.
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                    {/* <Accordion expanded={expanded2 === 'panel2'} onChange={handleChange2('panel2')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel2a-content"
                            id="panel2a-header"
                        >
                            <CsTypography weight={'bold'}>How do I book United Signature Service for my upcoming
                                trip?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                                Click <CsLink href="/booking" target="_self" style={{ color: '#333399' }}>“Get a Quick
                                Quote”</CsLink> in the Home Page. Complete the online booking form and receive a price
                                specific to your itinerary.
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion> */}
                    <Accordion expanded={expanded2 === 'panel3'} onChange={handleChange2('panel3')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel3a-content"
                            id="panel3a-header"
                        >
                            <CsTypography weight={'bold'}>Where will my United Signature Service concierge meet
                                me?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                                If you requested departure service at the start of your itinerary,
                                the representative will call your point of contact before your travel date to arrange a
                                specific meeting point outside the terminal. If you requested this service for your
                                flight arrival or at a connecting city, your United Signature Service concierge will
                                meet you at the jet bridge, holding a sign with your name.
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion expanded={expanded2 === 'panel4'} onChange={handleChange2('panel4')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel4a-content"
                            id="panel4a-header"
                        >
                            <CsTypography weight={'bold'}>How can I change or cancel my United Signature Service
                                reservation?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                                If you need to change your reservation, please email us at <CsLink href="mailto:united@globalairportconcierge.com" target="_self"
                        style={{ color: '#333399' }}>
                    &nbsp;united@globalairportconcierge.com
                </CsLink> . If you make a change at least 48 hours before the date of service,
                                there is no service charge. Please note that for any change made less than 48 hours
                                before the date of service, there will be a service change, which varies by airport. For
                                more details, refer to the terms and conditions listed at the bottom of your
                                confirmation email.
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion expanded={expanded2 === 'panel5'} onChange={handleChange2('panel5')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel5a-content"
                            id="panel5a-header"
                        >
                            <CsTypography weight={'bold'}>How do I contact United Signature Service?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                               Get in touch with us by emailing  <CsLink href="mailto:united@globalairportconcierge.com" target="_self"
                        style={{ color: '#333399' }}>
                    &nbsp;united@globalairportconcierge.com
                </CsLink>
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion expanded={expanded2 === 'panel6'} onChange={handleChange2('panel6')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel6a-content"
                            id="panel6a-header"
                        >
                            <CsTypography weight={'bold'}>Will I receive an email confirmation?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                                Yes. Please have a copy of this email confirmation with you on the day of your service.
                                If you have not received your email confirmation within 24 hours of booking,
                                please notify us via email..
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion expanded={expanded2 === 'panel7'} onChange={handleChange2('panel7')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel7a-content"
                            id="panel7a-header"
                        >
                            <CsTypography weight={'bold'}>What if I need  a
                                wheelchair?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>Wheelchairs are available upon request when booking your flight.
                                 For more information, visit  <CsLink
                                href="https://united.com/ual/en/us/fly/contact/special-needs.html" target="_blank"
                                rel="noreferrer noopener" style={{ color: '#333399' }}>Wheelchair Accessibility</CsLink> page.
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion expanded={expanded2 === 'panel8'} onChange={handleChange2('panel8')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel8a-content"
                            id="panel8a-header"
                        >
                            <CsTypography weight={'bold'}>Do I need to tip the United Signature Service
                                concierge?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                             Tipping your concierge is optional.
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                    <Accordion expanded={expanded2 === 'panel9'} onChange={handleChange2('panel9')}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel9a-content"
                            id="panel9a-header"
                        >
                            <CsTypography weight={'bold'}>What are GAC add-ons?</CsTypography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <CsTypography>
                             Global Airport Concierge (GAC) add-ons are extras that aren’t included in Signature Service, including executive car transfer, hotel bookings, personal shopper services, gift services, and airport courier services. You can request them for an additional fee in the “GAC add-ons” section while booking.
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                </Grid>
            </Grid>

        </Box>

        <Footer mt={30}/>
    </>;
}

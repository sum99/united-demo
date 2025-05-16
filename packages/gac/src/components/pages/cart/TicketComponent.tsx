import React from 'react';
import { Ticket, TicketContent, TicketHeader } from 'gac/src/components/elements/GTicket';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Grid from '@mui/material/Grid';
import { Box, Stack } from '@mui/material';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CloseIcon from '@mui/icons-material/Close';

import PulsingBlob from 'gac/src/components/elements/PulseDot';
import FlightIcon from '@mui/icons-material/Flight';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import moment from 'moment/moment';
import { JourneyType } from '@/types/booking';
import { translate } from '@/lib/i18n';

interface TicketComponentProps {
    journey: JourneyType;
    onRefresh: any;
    prevConnection: boolean;
    isConnection: boolean;
    nextConnection: JourneyType;
}

export default function TicketComponent({
  journey, onRefresh, prevConnection, isConnection, nextConnection,
}: TicketComponentProps) {
  const handleRemove = () => {
    const currentJourneys: JourneyType[] = JSON.parse(localStorage.getItem('journeys') ?? '[]');

    let newJourneys = currentJourneys.filter((item) => {
      if (item.ref !== journey.ref) {
        return item;
      }

      return false;
    });

    if (isConnection && nextConnection) {
      newJourneys = newJourneys.filter((item) => {
        if (item.ref !== nextConnection.ref) {
          return item;
        }

        return false;
      });
    }

    localStorage.setItem('journeys', JSON.stringify(newJourneys));
    onRefresh();
    // router.push('/cart');
  };

  return <Ticket>
        <TicketHeader
            backgroundColor={'primary.main'}
            title={
                <CsTypography weight={'semiBold'} color={'white.main'} variable={{ flight: journey.flight }}>
                    headings.journey_ticket
                </CsTypography>
            }
        />
        <TicketContent>
            <Grid container>
                <Grid md={2} xs={12} item>
                    <Stack spacing={2} direction={'row'}>
                        {/* <GButton size={'small'} color={'secondary'} startIcon={<EditIcon/>} onClick={handelEdit}> */}
                        {/*   <CsTypography size={'tinyText'}>Edit</CsTypography> */}
                        {/* </GButton> */}
                        {!prevConnection ? <GButton
                            size={'small'}
                            startIcon={<CloseIcon color={'white' as any} fontWeight={700}/>}
                        >
                            <CsTypography size={'tinyText'} color={'white.main'} onClick={handleRemove}>
                                buttons.remove
                            </CsTypography>
                        </GButton> : null}
                    </Stack>
                </Grid>
                <Grid md={10} xs={12} item textAlign={'right'}>
                    {/* <GButton color={'secondary'} size={'small'}> */}
                    {/*   <CsTypography size={'tinyText'}>Add More Services</CsTypography> */}
                    {/* </GButton> */}
                </Grid>
            </Grid>
            <Box mb={15}/>
            <Grid container>
                <Grid md={2} xs={12} textAlign={'left'}>
                    <Box textAlign={'left'} translate={false}>
                        <CsTypography weight={'bold'}>{journey.flightDetails.departureAirport.iata}</CsTypography>
                        <Box/>
                        <CsTypography size={'tinyText'}>{journey.flightDetails.departureAirport.city}</CsTypography>
                    </Box>
                    <Box textAlign={'left'} display={'inline-block'} mt={5}>
                        <CsTypography weight={'bold'}>{moment(journey.flightDetails.departureDate)
                          .format('hh:mm A')}</CsTypography>
                        <Box/>
                        <CsTypography size={'tinyText'}>{moment(journey.flightDetails.departureDate)
                          .format('LL')}</CsTypography>
                    </Box>
                </Grid>
                <Grid md={8} xs={12} textAlign={'center'} position={'relative'} sx={{ my: { xs: 5, md: 0 } }}>
                    <PulsingBlob right={20} top={10}/>
                    <Box
                        borderTop={'dashed 1px #ccc'}
                        textAlign={'center'}
                        position={'relative'}
                        height={'0px'}
                        mt={3}
                        mr={5}
                    >
                        <FlightIcon
                            color={'secondary'}
                            sx={{
                              verticalAlign: 'bottom',
                              mr: 1,
                              transform: 'rotate(90deg)',
                              bottom: '-14px',
                              position: 'absolute',
                            }}
                        />
                    </Box>
                    <PulsingBlob left={0} top={10}/>
                    <Box display={'inline-block'} mt={3}>
                        <CsTypography size={'tinyText'}>{journey.flightDuration}</CsTypography>
                        <Box mb={1}/>
                        <CsTypography weight={'bold'}>{journey.flight}</CsTypography>
                    </Box>
                </Grid>
                <Grid md={2} xs={12} textAlign={'right'}>
                    <Box textAlign={'right'} display={'inline-block'} translate={false}>
                        <CsTypography weight={'bold'}>{journey.flightDetails.arrivalAirport.iata}</CsTypography>
                        <Box/>
                        <CsTypography size={'tinyText'}>{journey.flightDetails.arrivalAirport.city}</CsTypography>
                    </Box>
                    <Box textAlign={'right'} display={'inline-block'} mt={5}>
                        <CsTypography weight={'bold'}>{moment(journey.flightDetails.arrivalDate)
                          .format('hh:mm A')}</CsTypography>
                        <Box/>
                        <CsTypography size={'tinyText'}>{moment(journey.flightDetails.arrivalDate)
                          .format('LL')}</CsTypography>
                    </Box>
                </Grid>
            </Grid>
            <Box
                my={10}
                py={5}
                borderTop={'dashed 1px'}
                borderBottom={'dashed 1px'}
                borderColor={'grey.300'}
            >
                <CsTypography>
                    {journey.adult} {translate('adult')} |{' '}
                    {journey.child} {translate('child')} |{' '}
                    {journey.infant} {translate('infant')} |{' '}
                    {journey.bagMedium} {translate('bags')}
                </CsTypography>
            </Box>
            <Grid container mb={2} mt={2}>
                <Grid md={6} item xs={12}>
                    <CsTypography weight={'bold'} variable={{ flight: journey.flightDetails.departureAirport.city }}>
                        headings.journey_ticket
                    </CsTypography>
                    {!journey.stops.departure.services.length
                        && <Box my={2}>
                            <CsTypography fontStyle={'italic'}>[NO SERVICE]</CsTypography>
                    </Box> }
                    {(journey.stops.departure.services ?? []).map((service) => (
                        <Box my={2} key={service}>
                            <CsTypography>
                                <CheckCircleIcon
                                    fontSize={'small'}
                                    sx={{ verticalAlign: 'middle' }}
                                    color={'primary'}
                                />{' '}
                                <CsTypography>{service.service?.serviceName}</CsTypography>
                            </CsTypography>
                        </Box>
                    ))}
                </Grid>
                <Grid md={6} xs={12} item>
                    <CsTypography weight={'bold'} variable={{ flight: journey.flightDetails.arrivalAirport.city }}>
                        headings.journey_ticket
                    </CsTypography>
                    {(journey.stops.arrival.services ?? []).map((service) => (
                        <Box my={2} key={service}>
                            <CsTypography>
                                <CheckCircleIcon
                                    fontSize={'small'}
                                    sx={{ verticalAlign: 'middle' }}
                                    color={'primary'}
                                />{' '}
                                <CsTypography>{service.service?.serviceName}</CsTypography>
                            </CsTypography>
                        </Box>
                    ))}
                </Grid>
            </Grid>
        </TicketContent>
    </Ticket>;
}

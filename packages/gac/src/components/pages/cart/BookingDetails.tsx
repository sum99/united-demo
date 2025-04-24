'use client';

import {
  Accordion as AccordionMui,
  AccordionDetails,
  AccordionSummary as AccordionSummaryMui,
  Box,
  CardContent,
  TextField,
  Tooltip,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import Footer from '@/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import Grid from '@mui/material/Grid';
import SwapVerticalCircleIcon from '@mui/icons-material/SwapVerticalCircle';
import OrderSummary from 'gac/src/components/pages/cart/OrderSummary/OrderSummary';
import PulsingBlob from 'gac/src/components/elements/PulseDot';
import FlightIcon from '@mui/icons-material/Flight';
import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { JourneyType } from '@/types/booking';
import moment from 'moment';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import bookingSchema from 'gac/src/services/booking/schema';
import Passenger from 'gac/src/components/pages/cart/Passenger';
import BookerDetails from 'gac/src/components/pages/cart/BookerDetails';
import ConnectingAirportsIcon from '@mui/icons-material/ConnectingAirports';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';
import CsLink from '@/components/elements/CsLink/CsLink';
import Card from '@mui/material/Card';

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

const PaddedBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: '60px 10% 60px 10%',
}));
const Accordion = styled(AccordionMui)(({ theme }: { theme: Theme }) => ({
  backgroundColor: 'transparent',
  boxShadow: 'none',
  '&.Mui-expanded': {
    margin: '0!important',
  },
  '::before': {
    backgroundColor: 'transparent',
  },
}));
const AccordionSummary = styled(AccordionSummaryMui)(({ theme }: { theme: Theme }) => ({
  '& .MuiAccordionSummary-content': {
    display: 'block',
    margin: '0!important',
    '& .PassengerContent': {
      border: 'solid 2px',
      borderColor: 'transparent',
    },
  },
  '&.Mui-expanded': {
    margin: '0!important',
    minHeight: '3rem !important',
    '& .PassengerContent': {
      borderColor: theme.palette.secondary.main,
    },
  },
}));

export default function BookingDetails() {
  const [expanded, setExpanded] = React.useState<boolean | undefined>(false);
  const [journeys, setJourneys] = useState<JourneyType[]>([]);
  const { booker } = useBooker();

  const {
    register,
    getValues,
    trigger,
    control,
    watch,
    setValue,
    formState: {
      errors,
      dirtyFields,
    },
    handleSubmit,
  } = useForm({
    reValidateMode: 'onChange',
    resolver: yupResolver(bookingSchema),
  });

  const journeysWatch: JourneyType[] = watch('journeys');

  const handleRefresh = () => {
    const currentJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
    setJourneys(currentJourneys);
    setValue('journeys', currentJourneys);
  };

  const handleChange = (panel: boolean | undefined) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const onSubmit = () => {
    console.log(journeysWatch);
  };

  useEffect(() => {
    handleRefresh();
  }, []);

  useEffect(() => {
    trigger('journeys');
  }, [journeysWatch]);

  useEffect(() => {
    const subscription = watch((changedJourneys, b) => {
      const index = parseInt((b.name ?? '').split('.')[1], 10);
      const isConnection = !!getValues(`journeys.${index}.stops.arrival.connection`);

      if (isConnection) {
        setValue(`journeys.${index + 1}.passengers`, getValues(`journeys.${index}.passengers`));
        setValue(`journeys.${index + 1}.stops.arrival.contactPoint`, getValues(`journeys.${index}.stops.arrival.contactPoint`));
        setValue(`journeys.${index + 1}.stops.departure.contactPoint`, getValues(`journeys.${index}.stops.departure.contactPoint`));
      }
      localStorage.setItem('journeys', JSON.stringify(changedJourneys.journeys));
      trigger('journeys');
    });
    return () => subscription.unsubscribe();
  }, [watch]);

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
                <CsTypography
                    size={'giant'}
                    color={'white.main'}
                    weight={'bold'}
                    textAlign={'center'}
                    component={'div'}>
                    Booking Details
                </CsTypography>
            </Box>
        </Box>
        <PaddedBox>
            <Grid container spacing={2}>
                <Grid md={8} xs={12} item>
                    <CardContent sx={{ p: { md: '2.5rem!important', xs: 0 } }}>
                        <Box mb={5}>
                            <form onSubmit={handleSubmit(onSubmit)}>

                                {journeys.map((journey, index) => {
                                  const isConnection = journey.stops.arrival.connection;
                                  const isLastFlight = index === journeys.length - 1;
                                  const nextFlight = isLastFlight ? null : journeys[index + 1];
                                  const isPreviousConnection = !!journeys[index - 1]?.stops.arrival.connection;

                                  if (isConnection && nextFlight) {
                                    return (
                                            <Box mb={7}>
                                                <CsTypography weight={'bold'} size={'mediumLarge'}
                                                              color={'secondary.main'}>
                                                    {journey.flight}
                                                </CsTypography>
                                                <Accordion defaultExpanded>
                                                    <AccordionSummary aria-controls="panel1bh-content"
                                                                      id="panel1bh-header">
                                                        <Box
                                                            className={'PassengerContent'}
                                                            sx={{
                                                              backgroundColor: 'grey.200',
                                                              borderRadius: 3,
                                                              p: 5,
                                                              pt: 12,
                                                              mt: 5,
                                                              mb: 0,
                                                            }}

                                                        >
                                                            <Grid container>
                                                                <Grid md={2} xs={12} textAlign={'left'}>
                                                                    <Box textAlign={'left'} display={'inline-block'}>
                                                                        <CsTypography weight={'bold'} translate={false}>
                                                                            {journey.flightDetails.departureAirport.iata}
                                                                        </CsTypography>
                                                                        <Box/>
                                                                        <CsTypography size={'tinyText'}>
                                                                            {journey.flightDetails.departureAirport.city}
                                                                        </CsTypography>
                                                                    </Box>
                                                                </Grid>
                                                                <Grid md={8} xs={12} textAlign={'center'} position={'relative'}>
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
                                                                            color={'primary'}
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
                                                                        <CsTypography
                                                                            weight={'bold'}
                                                                            color={'primary.main'}
                                                                            style={{
                                                                              position: 'absolute',
                                                                              marginTop: -50,
                                                                            }}
                                                                        >
                                                                            {journey.flight}
                                                                        </CsTypography>
                                                                        <CsTypography size={'tinyText'}>
                                                                            {journey.flightDuration}
                                                                        </CsTypography>
                                                                    </Box>
                                                                </Grid>
                                                                <Grid md={2} xs={12} textAlign={'right'}>
                                                                    <Box textAlign={'right'} display={'inline-block'}>
                                                                        <CsTypography weight={'bold'} translate={false}>
                                                                            {journey.flightDetails.arrivalAirport.iata}
                                                                        </CsTypography>
                                                                        <Box/>
                                                                        <CsTypography size={'tinyText'}>
                                                                            {journey.flightDetails.arrivalAirport.city}
                                                                        </CsTypography>
                                                                    </Box>
                                                                </Grid>
                                                            </Grid>
                                                            <Box
                                                                borderTop={'dotted 2px'}
                                                                position={'relative'}
                                                                height={'0px'}
                                                                my={6}
                                                                mb={12}
                                                                mx={1}
                                                                sx={{ borderTop: '1px #ccc dashed' }}
                                                            >
                                                                <SwapVerticalCircleIcon
                                                                    fontSize={'small'}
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
                                                                />
                                                            </Box>
                                                            <Grid container>
                                                                <Grid md={2} xs={12} textAlign={'left'}>
                                                                    <Box textAlign={'left'} display={'inline-block'}>
                                                                        <CsTypography weight={'bold'} translate={false}>
                                                                            {journeys[index + 1].flightDetails.departureAirport.iata}
                                                                        </CsTypography>
                                                                        <Box/>
                                                                        <CsTypography size={'tinyText'}>
                                                                            {journeys[index + 1].flightDetails.departureAirport.city}
                                                                        </CsTypography>
                                                                    </Box>
                                                                </Grid>
                                                                <Grid md={8} xs={12} textAlign={'center'} position={'relative'}>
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
                                                                            color={'primary'}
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
                                                                        <CsTypography
                                                                            weight={'bold'}
                                                                            color={'primary.main'}
                                                                            style={{
                                                                              position: 'absolute',
                                                                              marginTop: -50,
                                                                            }}
                                                                        >
                                                                            {journeys[index + 1].flight}
                                                                        </CsTypography>
                                                                        <CsTypography size={'tinyText'}>
                                                                            {journeys[index + 1].flightDuration}
                                                                        </CsTypography>
                                                                    </Box>
                                                                </Grid>
                                                                <Grid md={2} xs={12} textAlign={'right'}>
                                                                    <Box textAlign={'right'} display={'inline-block'}>
                                                                        <CsTypography weight={'bold'} translate={false}>
                                                                            {journeys[index + 1].flightDetails.arrivalAirport.iata}
                                                                        </CsTypography>
                                                                        <Box/>
                                                                        <CsTypography size={'tinyText'}>
                                                                            {journeys[index + 1].flightDetails.arrivalAirport.city}
                                                                        </CsTypography>
                                                                    </Box>
                                                                </Grid>
                                                            </Grid>
                                                            <Box my={5} sx={{ borderTop: '1px #FFFFFF33 dashed' }}/>
                                                            <Grid container>
                                                                <Grid md={4} xs={12} textAlign={'left'}>
                                                                    <Box textAlign={'left'} display={'inline-block'}>
                                                                        <CsTypography weight={'bold'}>
                                                                            {orderDetails.departureTime}
                                                                        </CsTypography>
                                                                        <Box/>
                                                                        <CsTypography size={'verySmall'}>
                                                                            {orderDetails.departureDate}
                                                                        </CsTypography>
                                                                    </Box>
                                                                </Grid>
                                                                <Grid md={4} xs={12} textAlign={'center'}
                                                                      position={'relative'}/>
                                                                <Grid md={4} xs={12} textAlign={'right'}>
                                                                    <Box display={'inline-block'}>
                                                                        <CsTypography weight={'bold'}>
                                                                            {moment(journeys[index + 1].flightDetails.arrivalDate)
                                                                              .format('hh:mm A')}
                                                                        </CsTypography>
                                                                        <Box/>
                                                                        {orderDetails.departureTime && orderDetails.departureDate ? (
                                                                            <CsTypography size={'verySmall'}>
                                                                                {moment(journeys[index + 1].flightDetails.arrivalDate)
                                                                                  .format('LL')}
                                                                            </CsTypography>
                                                                        ) : null}
                                                                    </Box>
                                                                </Grid>
                                                            </Grid>
                                                        </Box>
                                                    </AccordionSummary>
                                                    <AccordionDetails sx={{ pt: 0 }}>

                                                        <Box my={5}/>
                                                        {[{
                                                          index,
                                                          stopType: 'departure',
                                                          connection: false,
                                                        }, {
                                                          index: index + 1,
                                                          stopType: 'departure',
                                                          connection: true,
                                                        }, {
                                                          index: index + 1,
                                                          stopType: 'arrival',
                                                          connection: false,
                                                        }].map((stopItem: {
                                                            index: number,
                                                            connection: boolean,
                                                            stopType: 'departure' | 'arrival' | string
                                                        }) => {
                                                          if (!journeys[stopItem.index].stops?.[stopItem.stopType]?.services?.length) {
                                                            return null;
                                                          }

                                                          return <Accordion
                                                                defaultExpanded
                                                                onChange={handleChange(expanded)}
                                                                sx={{
                                                                  borderRadius: '10px!important',
                                                                  overflow: 'hidden',
                                                                  my: 5,
                                                                }}
                                                            >
                                                                <AccordionSummary
                                                                    expandIcon={<ExpandCircleDownIcon
                                                                        color={'primary'}/>}
                                                                    sx={{
                                                                      pl: 5,
                                                                      backgroundColor: 'grey.300',
                                                                    }}
                                                                >
                                                                    {(journeysWatch[index].stops?.[stopItem.stopType as 'departure' | 'arrival'].contactPoint?.name?.length
                                                                        && journeysWatch[index].stops?.[stopItem.stopType as 'departure' | 'arrival'].contactPoint?.contact?.length)
                                                                      ? <Tooltip title="Completed" arrow
                                                                                   placement={'top'}>
                                                                            <CheckCircleIcon sx={{
                                                                              verticalAlign: 'middle',
                                                                              color: 'primary.dark',
                                                                              mr: 2,
                                                                            }}/>
                                                                        </Tooltip> : null}
                                                                    <CsTypography>
                                                                        {journeys[stopItem.index].flightDetails[`${stopItem.stopType}Airport`].iata} {stopItem.stopType} point
                                                                        of contact information
                                                                    </CsTypography>
                                                                    {stopItem?.connection
                                                                      ? <ConnectingAirportsIcon sx={{
                                                                        verticalAlign: 'middle',
                                                                        ml: '10px',
                                                                      }}/> : null}
                                                                </AccordionSummary>
                                                                <AccordionDetails sx={{
                                                                  backgroundColor: 'grey.50',
                                                                  p: 5,
                                                                }}>
                                                                    <Grid container spacing={8}>
                                                                        <Grid md={12} xs={12} item>
                                                                            <TextField
                                                                                {...register(`journeys.${index}.stops.${stopItem.stopType as 'arrival' | 'departure'}.contactPoint.name`)}
                                                                                variant="standard"
                                                                                label={<CsTypography>Point of
                                                                                    Contact</CsTypography>}
                                                                                placeholder={'Name'}
                                                                                color={'secondary'}
                                                                                fullWidth
                                                                                size={'medium'}/>
                                                                        </Grid>
                                                                        <Grid md={12} xs={12} item>
                                                                            <TextField
                                                                                {...register(
                                                                                  `journeys.${index}.stops.${stopItem.stopType as 'arrival' | 'departure'}.contactPoint.contact`,
                                                                                  {
                                                                                    required: 'Phone number is required',
                                                                                    pattern: {
                                                                                      value: /^\+/,
                                                                                      message: 'Phone number must start with a "+"',
                                                                                    },
                                                                                  },
                                                                                )}
                                                                                variant="standard"
                                                                                label={'Phone Number'}
                                                                                placeholder={'1234567890'}
                                                                                color={'secondary'}
                                                                                fullWidth
                                                                                size={'medium'}/>
                                                                        </Grid>
                                                                        <Grid md={12} xs={12} item>
                                                                            <TextField
                                                                                {...register(`journeys.${index}.stops.${stopItem.stopType as 'arrival' | 'departure'}.specialNotes`)}
                                                                                variant="standard"
                                                                                label={'Special Notes'}
                                                                                placeholder={'Special Notes'}
                                                                                color={'secondary'}
                                                                                fullWidth
                                                                                multiline
                                                                                minRows={3}
                                                                                size={'medium'}/>
                                                                        </Grid>
                                                                    </Grid>
                                                                    <Box mb={7}/>
                                                                </AccordionDetails>
                                                            </Accordion>;
                                                        })}
                                                        <Accordion
                                                            defaultExpanded
                                                            sx={{
                                                              borderRadius: '10px!important',
                                                              overflow: 'hidden',
                                                            }}
                                                        >
                                                            <AccordionSummary
                                                                expandIcon={<ExpandCircleDownIcon color={'primary'}/>}
                                                                sx={{
                                                                  pl: 5,
                                                                  backgroundColor: 'grey.300',
                                                                }}
                                                            >

                                                                {(Object.keys(dirtyFields).length && !errors.journeys?.[index]?.passengers?.adult?.filter((value) => value !== null).length)
                                                                  ? <Tooltip title="Completed" arrow placement={'top'}>
                                                                        <CheckCircleIcon sx={{
                                                                          verticalAlign: 'middle',
                                                                          color: 'primary.dark',
                                                                          mr: 2,
                                                                        }}/>
                                                                    </Tooltip> : null}
                                                                <CsTypography>Adult Passenger Details</CsTypography>
                                                            </AccordionSummary>
                                                            <AccordionDetails sx={{
                                                              backgroundColor: 'grey.50',
                                                              p: 5,
                                                            }}>
                                                                {Array.from({ length: journey.adult }, (_, i: number) => (
                                                                    <Controller
                                                                        key={i}
                                                                        control={control}
                                                                        {...register(`journeys.${index}.passengers.adult.${i}`)}
                                                                        render={({ field }) => <Passenger
                                                                            type="adult"
                                                                            index={i} {...field}
                                                                            errors={errors.journeys?.[index]?.passengers?.adult?.[i]}
                                                                        />}

                                                                    />
                                                                ))}
                                                            </AccordionDetails>
                                                        </Accordion>

                                                        {+journey.child ? <>
                                                            <Box mb={5}/>
                                                            <Accordion
                                                                defaultExpanded
                                                                sx={{
                                                                  borderRadius: '10px!important',
                                                                  overflow: 'hidden',
                                                                }}
                                                            >
                                                                <AccordionSummary
                                                                    expandIcon={<ExpandCircleDownIcon
                                                                        color={'primary'}/>}
                                                                    sx={{
                                                                      pl: 5,
                                                                      backgroundColor: 'grey.300',
                                                                    }}
                                                                >
                                                                    {(Object.keys(dirtyFields).length && !errors.journeys?.[index]?.passengers?.child?.filter((value) => value !== null).length)
                                                                      ? <Tooltip title="Completed" arrow
                                                                                   placement={'top'}>
                                                                            <CheckCircleIcon sx={{
                                                                              verticalAlign: 'middle',
                                                                              color: 'primary.dark',
                                                                              mr: 2,
                                                                            }}/>
                                                                        </Tooltip> : null}
                                                                    <CsTypography>Child Passenger Details</CsTypography>
                                                                </AccordionSummary>
                                                                <AccordionDetails sx={{
                                                                  backgroundColor: 'grey.50',
                                                                  p: 5,
                                                                }}>
                                                                    {Array.from({ length: journey.child }, (_, i: number) => (
                                                                        <Controller
                                                                            key={i}
                                                                            control={control}
                                                                            {...register(`journeys.${index}.passengers.child.${i}`)}
                                                                            render={({ field }) => <Passenger
                                                                                type="child"
                                                                                index={i}
                                                                                {...field}
                                                                                errors={errors.journeys?.[index]?.passengers?.child?.[i]}
                                                                            />}

                                                                        />
                                                                    ))}

                                                                </AccordionDetails>
                                                            </Accordion>
                                                        </> : null}
                                                        {+journey.infant ? <>
                                                            <Box mb={5}/>

                                                            <Accordion
                                                                defaultExpanded
                                                                sx={{
                                                                  borderRadius: '10px!important',
                                                                  overflow: 'hidden',
                                                                }}
                                                            >
                                                                <AccordionSummary
                                                                    expandIcon={<ExpandCircleDownIcon
                                                                        color={'primary'}/>}
                                                                    sx={{
                                                                      pl: 5,
                                                                      backgroundColor: 'grey.300',
                                                                    }}
                                                                >
                                                                    {(Object.keys(dirtyFields).length && !errors.journeys?.[index]?.passengers?.infant?.filter((value) => value !== null).length)
                                                                      ? <Tooltip title="Completed" arrow
                                                                                   placement={'top'}>
                                                                            <CheckCircleIcon sx={{
                                                                              verticalAlign: 'middle',
                                                                              color: 'primary.dark',
                                                                              mr: 2,
                                                                            }}/>
                                                                        </Tooltip> : null}
                                                                    <CsTypography>Infant Passenger
                                                                        Details</CsTypography>
                                                                </AccordionSummary>
                                                                <AccordionDetails sx={{
                                                                  backgroundColor: 'grey.50',
                                                                  p: 5,
                                                                }}>
                                                                    {Array.from({ length: journey.infant }, (_, i: number) => (
                                                                        <Controller
                                                                            key={i}
                                                                            control={control}
                                                                            {...register(`journeys.${index}.passengers.infant.${i}`)}
                                                                            render={({ field }) => <Passenger
                                                                                type="infant"
                                                                                index={i}
                                                                                {...field}
                                                                                errors={errors.journeys?.[index]?.passengers?.infant?.[i]}
                                                                            />}

                                                                        />
                                                                    ))}

                                                                </AccordionDetails>
                                                            </Accordion>
                                                        </> : null}
                                                    </AccordionDetails>
                                                </Accordion>
                                            </Box>

                                    );
                                  }
                                  if (!isPreviousConnection) {
                                    return <Box mb={7}>
                                            <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'}>
                                                {journey.flight}
                                            </CsTypography>
                                            <Accordion defaultExpanded>
                                                <AccordionSummary id="panel1bh-header">
                                                    <Box
                                                        className={'PassengerContent'}
                                                        sx={{
                                                          backgroundColor: 'grey.200',
                                                          borderRadius: 3,
                                                          p: 5,
                                                          pt: 12,
                                                          mt: 5,
                                                          mb: 0,
                                                        }}

                                                    >

                                                        <Grid container>
                                                            <Grid md={2} xs={12} textAlign={'left'}>
                                                                <Box textAlign={'left'} display={'inline-block'}>
                                                                    <CsTypography weight={'bold'} translate={false}>
                                                                        {journey.flightDetails.departureAirport.iata}
                                                                    </CsTypography>
                                                                    <Box/>
                                                                    <CsTypography size={'tinyText'}>
                                                                        {journey.flightDetails.departureAirport.city}
                                                                    </CsTypography>
                                                                </Box>
                                                            </Grid>
                                                            <Grid md={8} xs={12} textAlign={'center'} position={'relative'}>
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
                                                                        color={'primary'}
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
                                                                    <CsTypography
                                                                        weight={'bold'}
                                                                        color={'primary.main'}
                                                                        style={{
                                                                          position: 'absolute',
                                                                          marginTop: -50,
                                                                        }}
                                                                    >
                                                                        {journey.flight}
                                                                    </CsTypography>
                                                                    <CsTypography size={'tinyText'}>
                                                                        {journey.flightDuration}
                                                                    </CsTypography>
                                                                </Box>
                                                            </Grid>
                                                            <Grid md={2} xs={12} textAlign={'right'}>
                                                                <Box textAlign={'right'} display={'inline-block'}>
                                                                    <CsTypography weight={'bold'} translate={false}>
                                                                        {journey.flightDetails.arrivalAirport.iata}
                                                                    </CsTypography>
                                                                    <Box/>
                                                                    <CsTypography size={'tinyText'}>
                                                                        {journey.flightDetails.arrivalAirport.city}
                                                                    </CsTypography>
                                                                </Box>
                                                            </Grid>
                                                        </Grid>
                                                        <Box my={5} sx={{ borderTop: '1px #FFFFFF33 dashed' }}/>
                                                        <Grid container>
                                                            <Grid md={4} xs={12} textAlign={'left'}>
                                                                <Box textAlign={'left'} display={'inline-block'}>
                                                                    <CsTypography weight={'bold'}>
                                                                        {moment(journey.flightDetails.departureDate)
                                                                          .format('hh:mm A')}
                                                                    </CsTypography>
                                                                    <Box/>
                                                                    <CsTypography size={'verySmall'}>
                                                                        {moment(journey.flightDetails.departureDate)
                                                                          .format('LL')}
                                                                    </CsTypography>
                                                                </Box>
                                                            </Grid>
                                                            <Grid md={4} xs={12} textAlign={'center'} position={'relative'}>
                                                            </Grid>
                                                            <Grid md={4} xs={12} textAlign={'right'}>
                                                                <Box display={'inline-block'}>
                                                                    <CsTypography weight={'bold'}>
                                                                        {moment(journey.flightDetails.arrivalDate)
                                                                          .format('hh:mm A')}
                                                                    </CsTypography>
                                                                    <Box/>
                                                                    {orderDetails.departureTime && orderDetails.departureDate ? (
                                                                        <CsTypography size={'verySmall'}>
                                                                            {moment(journey.flightDetails.arrivalDate)
                                                                              .format('LL')}
                                                                        </CsTypography>
                                                                    ) : null}
                                                                </Box>
                                                            </Grid>
                                                        </Grid>
                                                    </Box>
                                                </AccordionSummary>
                                                <AccordionDetails sx={{ pt: 0 }}>
                                                    <Box my={5}/>

                                                    {[{ index, stopType: 'departure' }, {
                                                      index,
                                                      stopType: 'arrival',
                                                    }].map((stopItem) => {
                                                      if (!journeys[stopItem.index].stops?.[stopItem.stopType]?.services?.length) {
                                                        return null;
                                                      }

                                                      return <Accordion
                                                            defaultExpanded
                                                            onChange={handleChange(expanded)}
                                                            sx={{
                                                              borderRadius: '10px!important',
                                                              overflow: 'hidden',
                                                              my: 5,
                                                            }}
                                                        >
                                                            <AccordionSummary
                                                                expandIcon={<ExpandCircleDownIcon color={'primary'}/>}
                                                                sx={{
                                                                  pl: 5,
                                                                  backgroundColor: 'grey.300',
                                                                }}
                                                            >
                                                                {(journeysWatch[index].stops?.[stopItem.stopType as 'departure' | 'arrival'].contactPoint?.name?.length
                                                                    && journeysWatch[index].stops?.[stopItem.stopType as 'departure' | 'arrival'].contactPoint?.contact?.length)
                                                                  ? <Tooltip title="Completed" arrow placement={'top'}>
                                                                        <CheckCircleIcon sx={{
                                                                          verticalAlign: 'middle',
                                                                          color: 'primary.dark',
                                                                          mr: 2,
                                                                        }}/>
                                                                    </Tooltip> : null}
                                                                <CsTypography>
                                                                    {journeys[stopItem.index].flightDetails[`${stopItem.stopType}Airport`].iata} {stopItem.stopType} point
                                                                    of contact information
                                                                </CsTypography>
                                                            </AccordionSummary>
                                                            <AccordionDetails sx={{
                                                              backgroundColor: 'grey.50',
                                                              p: 5,
                                                            }}>
                                                                <Grid container spacing={8}>
                                                                    <Grid md={12} xs={12} item>
                                                                        <TextField
                                                                            variant="standard"
                                                                            label={<CsTypography>Point of
                                                                                Contact</CsTypography>}
                                                                            placeholder={'Name'}
                                                                            color={'secondary'}
                                                                            fullWidth
                                                                            {...register(`journeys.${index}.stops.${stopItem.stopType as 'arrival' | 'departure'}.contactPoint.name`)}
                                                                            size={'medium'}/>
                                                                    </Grid>
                                                                    <Grid md={12} xs={12} item>
                                                                        <TextField
                                                                            variant="standard"
                                                                            label={<CsTypography>Phone Number (with
                                                                                country code)</CsTypography>}
                                                                            placeholder={'+44 1234567890'}
                                                                            color={'secondary'}
                                                                            fullWidth
                                                                            {...register(`journeys.${index}.stops.${stopItem.stopType}.contactPoint.contact`, {
                                                                              required: 'Phone number is required',
                                                                              pattern: {
                                                                                value: /^\+/,
                                                                                message: 'Phone number must start with a "+"',
                                                                              },
                                                                            })}
                                                                            size={'medium'}/>
                                                                    </Grid>
                                                                    <Grid md={12} xs={12} item>
                                                                        <TextField
                                                                            variant="standard"
                                                                            label={<CsTypography>Special
                                                                                Notes</CsTypography>}
                                                                            placeholder={'Special Notes'}
                                                                            color={'secondary'}
                                                                            fullWidth
                                                                            multiline
                                                                            minRows={3}
                                                                            {...register(`journeys.${index}.stops.${stopItem.stopType}.specialNotes`)}
                                                                            size={'medium'}/>
                                                                    </Grid>
                                                                </Grid>
                                                            </AccordionDetails>
                                                        </Accordion>;
                                                    })}
                                                    <Accordion
                                                        defaultExpanded
                                                        sx={{
                                                          borderRadius: '10px!important',
                                                          overflow: 'hidden',
                                                        }}
                                                    >
                                                        <AccordionSummary
                                                            expandIcon={<ExpandCircleDownIcon color={'primary'}/>}
                                                            sx={{
                                                              pl: 5,
                                                              backgroundColor: 'grey.300',
                                                            }}
                                                        >
                                                            {(Object.keys(dirtyFields).length && !errors.journeys?.[index]?.passengers?.adult?.filter((value) => value !== null).length)
                                                              ? <Tooltip title="Completed" arrow placement={'top'}>
                                                                    <CheckCircleIcon sx={{
                                                                      verticalAlign: 'middle',
                                                                      color: 'primary.dark',
                                                                      mr: 2,
                                                                    }}/>
                                                                </Tooltip> : null}
                                                            <CsTypography>Adult Passenger Details</CsTypography>
                                                        </AccordionSummary>
                                                        <AccordionDetails sx={{
                                                          backgroundColor: 'grey.50',
                                                          p: 5,
                                                        }}>
                                                            {Array.from({ length: journey.adult }, (_, i: number) => (
                                                                <Controller
                                                                    key={i}
                                                                    control={control}
                                                                    {...register(`journeys.${index}.passengers.adult.${i}`)}
                                                                    render={({ field }) => <Passenger
                                                                        type="adult"
                                                                        index={i} {...field}
                                                                        errors={errors.journeys?.[index]?.passengers?.adult?.[i]}
                                                                    />}

                                                                />
                                                            ))}

                                                        </AccordionDetails>
                                                    </Accordion>

                                                    {+journey.child ? <>
                                                        <Box mb={5}/>
                                                        <Accordion
                                                            defaultExpanded
                                                            sx={{
                                                              borderRadius: '10px!important',
                                                              overflow: 'hidden',
                                                            }}
                                                        >
                                                            <AccordionSummary
                                                                expandIcon={<ExpandCircleDownIcon color={'primary'}/>}
                                                                sx={{
                                                                  pl: 5,
                                                                  backgroundColor: 'grey.300',
                                                                }}
                                                            >{(Object.keys(dirtyFields).length && !errors.journeys?.[index]?.passengers?.child?.filter((value) => value !== null).length)
                                                              ? <Tooltip title="Completed" arrow placement={'top'}>
                                                                    <CheckCircleIcon sx={{
                                                                      verticalAlign: 'middle',
                                                                      color: 'primary.dark',
                                                                      mr: 2,
                                                                    }}/>
                                                                </Tooltip> : null}
                                                                <CsTypography>Child Passenger Details</CsTypography>
                                                            </AccordionSummary>
                                                            <AccordionDetails sx={{
                                                              backgroundColor: 'grey.50',
                                                              p: 5,
                                                            }}>
                                                                {Array.from({ length: journey.child }, (_, i: number) => (
                                                                    <Controller
                                                                        key={i}
                                                                        control={control}
                                                                        {...register(`journeys.${index}.passengers.child.${i}`)}
                                                                        render={({ field }) => <Passenger
                                                                            type="child"
                                                                            index={i}
                                                                            {...field}
                                                                            errors={errors.journeys?.[index]?.passengers?.child?.[i]}
                                                                        />}

                                                                    />
                                                                ))}
                                                            </AccordionDetails>
                                                        </Accordion>
                                                    </> : null}
                                                    {+journey.infant ? <>
                                                        <Box mb={5}/>

                                                        <Accordion
                                                            defaultExpanded
                                                            sx={{
                                                              borderRadius: '10px!important',
                                                              overflow: 'hidden',
                                                            }}
                                                        >
                                                            <AccordionSummary
                                                                expandIcon={<ExpandCircleDownIcon color={'primary'}/>}
                                                                sx={{
                                                                  pl: 5,
                                                                  backgroundColor: 'grey.300',
                                                                }}
                                                            >{(Object.keys(dirtyFields).length && !errors.journeys?.[index]?.passengers?.infant?.filter((value) => value !== null).length)
                                                              ? <Tooltip title="Completed" arrow placement={'top'}>
                                                                    <CheckCircleIcon sx={{
                                                                      verticalAlign: 'middle',
                                                                      color: 'primary.dark',
                                                                      mr: 2,
                                                                    }}/>
                                                                </Tooltip> : null}
                                                                <CsTypography>Infant Passenger Details</CsTypography>
                                                            </AccordionSummary>
                                                            <AccordionDetails sx={{
                                                              backgroundColor: 'grey.50',
                                                              p: 5,
                                                            }}>
                                                                {Array.from({ length: journey.infant }, (_, i: number) => (
                                                                    <Controller
                                                                        key={i}
                                                                        control={control}
                                                                        {...register(`journeys.${index}.passengers.infant.${i}`)}
                                                                        render={({ field }) => <Passenger
                                                                            type="infant"
                                                                            index={i}
                                                                            {...field}
                                                                            errors={errors.journeys?.[index]?.passengers?.infant?.[i]}
                                                                        />}

                                                                    />
                                                                ))}
                                                            </AccordionDetails>
                                                        </Accordion>
                                                    </> : null}
                                                </AccordionDetails>
                                            </Accordion>
                                        </Box>;
                                  }
                                  return null;
                                })}
                            </form>
                            <Box mb={2}/>

                            <Card sx={{ boxShadow: '0px 0px 15px 0px rgba(8, 76, 97, 0.2)', backgroundColor: 'primary.main', color: 'white.main' }}>
                                <CardContent>
                                    <ul>
                                        <li>
                                            <CsTypography weight={'bold'}>Returning Guest?</CsTypography>
                                            <CsTypography> Please </CsTypography> <CsLink
                                            href={`/login?redirect=${encodeURIComponent('/booking-details')}`}>
                                            <CsTypography weight={'bold'} color={'white.main'}>Login</CsTypography></CsLink><CsTypography> to
                                            access your
                                            account.</CsTypography>

                                        </li>
                                        <li>
                                            <CsTypography weight={'bold'}>New Here?</CsTypography> <CsTypography>Join us
                                            and </CsTypography> <CsLink
                                            href={`/register?redirect=${encodeURIComponent('/booking-details')}`}>
                                            <CsTypography weight={'bold'} color={'white.main'}>Register
                                                now.</CsTypography></CsLink><CsTypography> for a seamless
                                            experience.
                                        </CsTypography>
                                        </li>
                                        <li>
                                            <CsTypography weight={'bold'}>Just Browsing?</CsTypography>
                                            <CsTypography> No problem! Check out as a guest by entering your details
                                                below.</CsTypography>
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Box mb={5}/>
                            <BookerDetails booker={booker}/>
                        </Box>
                    </CardContent>
                </Grid>
                <Grid md={4} xs={12} item>
                    <OrderSummary journeys={journeys} isValid={!Object.keys(errors).length && booker?.id}/>
                </Grid>
            </Grid>
        </PaddedBox>
        <Footer/>
    </div>;
}

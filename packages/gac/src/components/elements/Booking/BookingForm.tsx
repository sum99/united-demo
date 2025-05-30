'use client';

import {
  Alert,
  Box,
  CardContent,
  Divider,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  RadioProps,
  TextField,
} from '@mui/material';
import React, {
  forwardRef, useEffect, useRef, useState,
} from 'react';
import Footer from '@/components/pages/home/Footer';
import Header from '@/components/elements/AppBar/CsAppBar';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import Grid from '@mui/material/Grid';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import FlightIcon from '@mui/icons-material/Flight';
import ConnectingAirportsIcon from '@mui/icons-material/ConnectingAirports';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import PassengersPicker from 'gac/src/components/pages/home/PassengersPicker';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsBaseSelect from 'gac/src/components/elements/CsSelect/CsBaseSelect';
import ServiceList from 'gac/src/components/pages/booking/ServiceList';
import PulsingBlob from 'gac/src/components/elements/PulseDot';
import { Ticket, TicketContent } from 'gac/src/components/elements/GTicket';
import { useSearchParams } from 'next/navigation';
import moment from 'moment';
import getFlightStats, { isConnection } from 'gac/src/services/booking/booking';
import { Controller, useFormContext } from 'react-hook-form';
import { JourneyType } from '@/types/booking';
import { convertMinutes, isServiceAdded, shouldDisableDate } from 'gac/src/services/helper';
import { translate } from '@/lib/i18n';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SelectFlight from 'gac/src/components/elements/SelectFlight';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';

function BpRadio(props: RadioProps | { label: string }) {
  return (
        <Radio
            disableRipple
            color="default"
            checkedIcon={<GButton size={'medium'} style={{ border: '1px solid transparent' }}>
                <CsTypography weight={'regular'} size={'extraSmall'}>
                    {props.label}
                </CsTypography>
            </GButton>}
            icon={<GButton variant={'outlined'} size={'medium'}>
                <CsTypography weight={'regular'} size={'extraSmall'} color={'common.black'}>
                    {props.label}
                </CsTypography>
            </GButton>}
            {...props}
        />
  );
}

const PaddedBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: '30px 10% 0 10%',
}));

function BookingForm({ handleSubmit }: any, ref) {
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const bookingRef = searchParams.get('ref');
  const flightRef = useRef();
  const { booker } = useBooker();
  const {
    register,
    control,
    watch,
    setValue,
    getValues,
  } = useFormContext();
  const journeys = watch('journeys');
  const adult = watch('journeys.0.adult', searchParams.get('adult') ?? 1);
  const child = watch('journeys.0.child', searchParams.get('child'));
  const infant = watch('journeys.0.infant', searchParams.get('infant'));
  const bagMedium = watch('journeys.0.bagMedium', searchParams.get('bagMedium') ?? 1);

  const firstArrivalTerminal = watch('journeys.0.stops.arrival.terminalId');
  const firstDepartureTerminal = watch('journeys.0.stops.departure.terminalId');

  const secondArrivalTerminal = watch('journeys.1.stops.arrival.terminalId');
  const secondDepartureTerminal = watch('journeys.1.stops.departure.terminalId');

  const flightNumber1 = watch('journeys.0.flight', searchParams.get('flight1[number]'));
  const flight1DepartureDate = watch('journeys.0.stops.departure.date', null);
  const stopFlight1TriggerWatch = useRef(false);

  const flightNumber2 = watch('journeys.1.flight', searchParams.get('flight2[number]'));
  const flight2DepartureDate = watch('journeys.1.stops.departure.date', null);
  const stopFlight2TriggerWatch = useRef(false);

  const [isConnectionFlight, setIsConnectionFlight] = useState(true);

  const [loadingFirst, setLoadingFirst] = useState(false);
  const [loadingSecond, setLoadingSecond] = useState(false);

  const [firstFlightDetails, setFirstFlightDetails] = useState(null);
  const [secondFlightDetails, setSecondFlightDetails] = useState(null);

  const [firstFlightDuration, setFirstFlightDuration] = useState('');
  const [secondFlightDuration, setSecondFlightDuration] = useState('');

  const [stopType, setStopType] = useState(searchParams.get('stopType') || 'arrival');

  const handleStopType = (_e, currentStopType) => {
    setStopType(currentStopType);
  };

  const setFlight = (data: any) => {
    setFirstFlightDetails(data);
    const duration = convertMinutes(data.elapsedTime);
    setFirstFlightDuration(duration);

    const selectedDepartureTerminal = data.departureAirport?.terminals.find((terminal: any) => terminal?.terminal_name?.split(' ')
      .pop() === data.departureTerminal);
    const selectedArrivalTerminal = data.arrivalAirport?.terminals.find((terminal: any) => terminal?.terminal_name?.split(' ')
      .pop() === data.arrivalTerminal);

    setValue('journeys.0.stops.departure.terminalId', selectedDepartureTerminal?.id ?? data.departureAirport?.terminals[0]?.id);
    setValue('journeys.0.stops.arrival.terminalId', selectedArrivalTerminal?.id ?? data.arrivalAirport?.terminals[0]?.id);
    setValue('journeys.0.flightDetails', data);
    setValue('journeys.0.flightDuration', duration);
  };

  const handleOnFlightSelect = (data: any) => {
    setFlight(data);
  };
  const addService = (type, selectedServices, index) => {
    setValue(`journeys.${index}.stops.${type}.services`, selectedServices?.map((service: any) => ({ ...service, id: service.serviceId })));
  };

  const handlePax = (pax: any) => {
    setValue('journeys.0.adult', pax.adult);
    setValue('journeys.0.child', pax.child);
    setValue('journeys.0.infant', pax.infant);
    setValue('journeys.0.bagMedium', pax.bags);

    if (stopType === 'connection') {
      setValue('journeys.1.adult', pax.adult);
      setValue('journeys.1.child', pax.child);
      setValue('journeys.1.infant', pax.infant);
      setValue('journeys.1.bagMedium', pax.bags);
    }
  };

  useEffect(() => {
    if (stopFlight1TriggerWatch.current) {
      return;
    }

    if (!loadingFirst && moment(flight1DepartureDate).isValid()) {
      setLoadingFirst(true);
      getFlightStats(flightNumber1, moment(flight1DepartureDate)
        .format('YYYY-MM-DD'))
        .then((res) => {
          if (res.flights.length > 1) {
            flightRef.current?.open(res.flights);
          } else {
            setFlight(res.flights[0]);
          }
        })
        .catch((e) => {
          if (e.status === 401) {
            window.location.reload();
          } else {
            alert(translate(e.message));
          }
        })
        .finally(() => {
          setLoadingFirst(false);
        });
    }
  }, [flight1DepartureDate]);

  useEffect(() => {
    if (stopFlight2TriggerWatch.current) {
      return;
    }

    if (!loadingSecond && moment(flight2DepartureDate).isValid()) {
      getFlightStats(flightNumber2, moment(flight2DepartureDate)
        .format('YYYY-MM-DD'))
        .then((res) => {
          setSecondFlightDetails(res.flights[0]);
          const duration = convertMinutes(res.flights[0].elapsedTime);
          setSecondFlightDuration(duration);

          const selectedDepartureTerminal = res.flights[0].departureAirport?.terminals.find((terminal: any) => terminal?.terminal_name?.split(' ')
            .pop() === res.flights[0].departureTerminal);
          const selectedArrivalTerminal = res.flights[0].arrivalAirport?.terminals.find((terminal: any) => terminal?.terminal_name?.split(' ')
            .pop() === res.flights[0].arrivalTerminal);

          setValue('journeys.1.stops.departure.terminalId', selectedDepartureTerminal.id ?? res.flights[0].departureAirport?.terminals[0].id);
          setValue('journeys.1.stops.arrival.terminalId', selectedArrivalTerminal.id ?? res.flights[0].arrivalAirport?.terminals[0].id);
          setValue('journeys.1.flightDetails', res.flights[0]);
          setValue('journeys.1.flightDuration', duration);
        })
        .catch(() => {
          alert(translate('error.invalid_flight'));
        })
        .finally(() => {
          setLoadingSecond(false);
        });
    }
  }, [flight2DepartureDate]);

  useEffect(() => {
    setTimeout(() => {
      setValue('journeys.0.flight', searchParams.get('flight1[number]'));
      setValue('journeys.0.adult', +(searchParams.get('adult') ?? 1));
      setValue('journeys.0.child', +(searchParams.get('child') ?? 0));
      setValue('journeys.0.infant', +(searchParams.get('infant') ?? 0));
      setValue('journeys.0.bagMedium', +(searchParams.get('bags') ?? 1));
      setValue('journeys.0.stops.arrival.terminalId', firstArrivalTerminal);
      setValue('journeys.0.stops.departure.terminalId', firstDepartureTerminal);
      setValue('journeys.0.stops.departure.date', moment(searchParams.get('flight1[date]')));
      setValue('journeys.0.stops.departure.meetingDate', moment(searchParams.get('flight1[date]')));

      if (stopType === 'connection') {
        setValue('journeys.1.flight', searchParams.get('flight2[number]'));
        setValue('journeys.1.adult', +(searchParams.get('adult') ?? 1));
        setValue('journeys.1.child', +(searchParams.get('child') ?? 0));
        setValue('journeys.1.infant', +(searchParams.get('infant') ?? 0));
        setValue('journeys.1.bagMedium', +(searchParams.get('bags') ?? 1));
        setValue('journeys.1.stops.departure.date', moment(searchParams.get('flight2[date]')));
        setValue('journeys.1.stops.departure.meetingDate', moment(searchParams.get('flight2[date]')));
        setValue('journeys.1.stops.departure.terminalId', secondDepartureTerminal);
        setValue('journeys.1.stops.arrival.terminalId', secondArrivalTerminal);
      }
    }, 1);
  }, [searchParams, stopType]);

  useEffect(() => {
    if (firstFlightDetails && secondFlightDetails) {
      setIsConnectionFlight(isConnection(firstFlightDetails, secondFlightDetails));
      setValue('journeys.0.stops.arrival.connection', true);
      setValue('journeys.1.stops.departure.connection', true);
    }
  }, [firstFlightDetails, secondFlightDetails]);

  useEffect(() => {
    if (firstFlightDetails) {
      stopFlight1TriggerWatch.current = true;
      setValue('journeys.0.stops.arrival.date', moment(firstFlightDetails.arrivalDate));
      setValue('journeys.0.stops.arrival.meetingDate', moment(firstFlightDetails.arrivalDate));
      setValue('journeys.0.stops.arrival.airportId', firstFlightDetails.arrivalAirport.id);

      setValue('journeys.0.stops.departure.meetingDate', moment(firstFlightDetails.departureDate));
      setValue('journeys.0.stops.departure.date', moment(firstFlightDetails.departureDate));
      setValue('journeys.0.stops.departure.airportId', firstFlightDetails.departureAirport.id);

      setTimeout(() => {
        stopFlight1TriggerWatch.current = false;
      }, 1);
    }
  }, [firstFlightDetails]);

  useEffect(() => {
    if (secondFlightDetails) {
      stopFlight2TriggerWatch.current = true;
      setValue('journeys.1.stops.arrival.date', moment(secondFlightDetails.arrivalDate));
      setValue('journeys.1.stops.arrival.meetingDate', moment(secondFlightDetails.arrivalDate));
      setValue('journeys.1.stops.arrival.airportId', secondFlightDetails.arrivalAirport.id);

      setValue('journeys.1.stops.departure.date', moment(secondFlightDetails.departureDate));
      setValue('journeys.1.stops.departure.meetingDate', moment(secondFlightDetails.arrivalDate));
      setValue('journeys.1.stops.departure.airportId', secondFlightDetails.departureAirport.id);
      setTimeout(() => {
        stopFlight2TriggerWatch.current = false;
      }, 1);
    }
  }, [secondFlightDetails]);

  useEffect(() => {
    setValue('journeys.0.stopType', stopType);
  }, [setValue, stopType, firstFlightDetails, secondFlightDetails]);

  useEffect(() => {
    if (ref) {
      const currentJourneys: JourneyType[] = JSON.parse(localStorage.getItem('journeys') ?? '[]');

      const editJourney = currentJourneys.find((item) => item.ref === ref);
      setValue('journeys.0', editJourney);
    }
  }, [bookingRef]);

  useEffect(() => {
    setValue('journeys.0.stops.departure.date', null);
    setFirstFlightDetails(null);
  }, [flightNumber1]);

  useEffect(() => {
    setValue('journeys.1.stops.departure.date', null);
    setSecondFlightDetails(null);
  }, [flightNumber2]);

  return <div ref={ref} style={{
    width: '100%',
    height: '100%',
  }}>
        <SelectFlight ref={flightRef} onClose={handleOnFlightSelect}/>
        <Box sx={{
          height: '50vh',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'relative',
          width: '100%',
          backgroundImage: 'url("/sample/booking-page.png")',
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
                    booking
                </CsTypography>
            </Box>
        </Box>
        <PaddedBox>
            <CardContent sx={{ p: { md: '2.5rem!important', xs: 0 } }}>
                <Box>
                    <Box mb={5}>
                        <FormControl>
                            <RadioGroup
                                onChange={handleStopType}
                                value={stopType}
                                sx={{ flexDirection: 'row' }}
                            >
                                <FormControlLabel
                                    value="arrival"
                                    control={<BpRadio
                                        label={<>
                                            <FlightTakeoffIcon color={'secondary'}
                                                               sx={{
                                                                 verticalAlign: 'bottom',
                                                                 mr: 1,
                                                               }}/>
                                            <CsTypography weight={'regular'}
                                                          size={'extraSmall'}>arrival</CsTypography>
                                        </>}/>}
                                    label={''}/>
                                <FormControlLabel value="departure" control={<BpRadio
                                    label={<>
                                        <FlightLandIcon color={'secondary'}
                                                        sx={{
                                                          verticalAlign: 'bottom',
                                                          mr: 1,
                                                        }}/>
                                        <CsTypography weight={'regular'}
                                                      size={'extraSmall'}>departure</CsTypography>
                                    </>}/>} label={''}/>
                                <FormControlLabel value="connection" control={<BpRadio
                                    label={<>
                                        <ConnectingAirportsIcon color={'secondary'}
                                                                sx={{
                                                                  verticalAlign: 'bottom',
                                                                  mr: 1,
                                                                }}/>
                                        <CsTypography weight={'regular'}
                                                      size={'extraSmall'}>connection</CsTypography>
                                    </>}/>} label={''}/>
                            </RadioGroup>
                        </FormControl>
                        <Box mb={4}/>
                        <Grid container spacing={6}>
                            <Grid md={6} xs={12} item>
                                <Controller
                                    control={control}
                                    {...register('journeys.0.flight')}
                                    render={({ field }) => <TextField
                                        inputProps={{ maxLength: 8 }}
                                        value={flightNumber1}
                                        fullWidth
                                        label={translate('flight_info.placeholder')}
                                        placeholder={`${translate('flight')}#`}
                                        onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                                    />
                                    }
                                />
                            </Grid>
                            <Grid md={2} xs={12} item>
                                <Controller
                                    control={control}
                                    {...register('journeys.0.stops.departure.date')}
                                    render={({ field }) => {
                                      if (!moment.isMoment(field.value) && field.value) {
                                        field.value = moment(field.value);
                                      }
                                      return <DatePicker
                                            sx={{ width: { xs: '100%', md: 'inherit' } }}
                                            shouldDisableDate={booker?.company?.roles?.includes('customer') ? null : shouldDisableDate}
                                            format={'MMMM Do YYYY'}
                                            label={translate('flight_info.departure_date')}
                                            disablePast
                                            slots={{
                                              openPickerIcon: () => <CalendarMonthIcon sx={{ color: 'primary.main' }}/>,
                                            }}
                                            slotProps={{
                                              textField: (params) => <TextField {...params} fullWidth
                                                                                  color={'secondary'}
                                                                                  size={'medium'}/>,
                                            }}
                                            {...field}
                                            onChange={() => false}
                                            onAccept={(newValue) => field.onChange(newValue)}
                                        />;
                                    }
                                    }
                                />

                            </Grid>
                            <Grid md={2} xs={12} item>
                                <PassengersPicker onChange={handlePax} adult={+adult} child={+child} infant={+infant}
                                                  bags={+bagMedium}
                                                  main="adult" label={'adult'}/>
                            </Grid>
                            <Grid md={2} xs={12} item>
                                <PassengersPicker onChange={handlePax} adult={+adult} child={+child} infant={+infant}
                                                  bags={+bagMedium}
                                                  main="bags" label={'bags'}/>

                            </Grid>
                        </Grid>
                    </Box>
                    {firstFlightDetails && <><Ticket reflectColor={'white.main'} backgroundColor={'grey.100'}
                                                     sx={{ borderColor: 'grey.200' }}>
                        <TicketContent>
                            <Grid container>
                                <Grid md={1} xs={12} textAlign={'left'}>

                                    <Box textAlign={'left'}>
                                        <CsTypography
                                            weight={'bold'} translate={false}>{firstFlightDetails.departureAirport.iata}</CsTypography>
                                        <Box/>
                                        <CsTypography
                                            size={'tinyText'}>{firstFlightDetails.departureAirport.city}</CsTypography>
                                    </Box>
                                    <Box textAlign={'left'} mt={2}>
                                        <CsTypography
                                            translate={false}
                                            noWrap weight={'bold'}>{moment(firstFlightDetails.departureDate)
                                              .format('hh:mm A')}</CsTypography>
                                        <Box/>
                                        <CsTypography
                                            translate={false}
                                            noWrap
                                            size={'tinyText'}>{moment(firstFlightDetails.departureDate)
                                              .format('LL')}</CsTypography>
                                    </Box>
                                </Grid>
                                <Grid md={10} xs={12} textAlign={'center'} position={'relative'}
                                      sx={{ my: { xs: 10, md: 0 } }}>
                                    <PulsingBlob right={20} top={10}/>
                                    <Box borderTop={'dashed 1px #ccc'}
                                         textAlign={'center'}
                                         position={'relative'}
                                         height={'0px'}
                                         mt={3}
                                         mr={5}
                                    >
                                        <FlightIcon color={'secondary'} sx={{
                                          verticalAlign: 'bottom',
                                          mr: 1,
                                          transform: 'rotate(90deg)',
                                          bottom: '-14px',
                                          position: 'absolute',
                                        }}/>
                                    </Box>
                                    <PulsingBlob left={0} top={10}/>

                                    <Box display={'inline-block'} mt={3}>
                                        <CsTypography size={'tinyText'}>{firstFlightDuration}</CsTypography>
                                        <Box mb={1}/>
                                        <CsTypography translate={false}
                                                      weight={'bold'}>{firstFlightDetails.carrierFsCode} {firstFlightDetails.flightNumber}</CsTypography>
                                    </Box>
                                </Grid>
                                <Grid md={1} xs={12} textAlign={'right'}>

                                    <Box textAlign={'right'}>
                                        <CsTypography
                                            weight={'bold'} translate={false}>{firstFlightDetails.arrivalAirport.iata}</CsTypography>
                                        <Box/>
                                        <CsTypography
                                            size={'tinyText'}>{firstFlightDetails.arrivalAirport.city}</CsTypography>
                                    </Box>
                                    <Box textAlign={'right'} mt={2}>
                                        <CsTypography
                                            noWrap
                                            translate={false}
                                            weight={'bold'}>{moment(firstFlightDetails.arrivalDate)
                                              .format('hh:mm A')}</CsTypography>
                                        <Box/>
                                        <CsTypography
                                            noWrap
                                            translate={false}
                                            size={'tinyText'}>{moment(firstFlightDetails.arrivalDate)
                                              .format('LL')}</CsTypography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </TicketContent>
                    </Ticket>
                        <Box mb={5}/>
                        <Grid container spacing={10}>
                            <Grid item md={6} xs={12}>
                                <CsTypography size={'extraSmall'}>departure</CsTypography>
                                <CsTypography style={{ marginLeft: 4 }} size={'extraSmall'}>terminal</CsTypography>
                                <Box mb={3}/>
                                <CsBaseSelect
                                    value={firstDepartureTerminal}
                                    options={firstFlightDetails.departureAirport.terminals.map((terminal) => ({
                                      label: terminal.terminal_name,
                                      value: terminal.id,
                                    }))}/>
                            </Grid>
                            <Grid item md={6} xs={12}>
                                <CsTypography size={'extraSmall'}>arrival</CsTypography>
                                <CsTypography size={'extraSmall'} style={{ marginLeft: 4 }}>terminal</CsTypography>
                                <Box mb={3}/>
                                <CsBaseSelect
                                    value={firstArrivalTerminal}
                                    options={firstFlightDetails.arrivalAirport.terminals.map((terminal) => ({
                                      label: terminal.terminal_name,
                                      value: terminal.id,
                                    }))}/>

                            </Grid>
                        </Grid>
                    </>}
                </Box>
                {stopType === 'connection' && <>
                    <Divider sx={{ mt: 8 }}/>
                    {!isConnectionFlight
                        && <Alert severity="error" variant={'filled'}>Please note that we consider a connection service as
                            two separate
                            services if the layover is more than 6 hours. Kindly book this as an arrival and a departure
                            service
                            separately.</Alert>}
                    <Box mt={10}>
                        <Box mb={5}>
                            <Box mb={4}/>
                            <Grid container spacing={6}>
                                <Grid md={6} xs={12} item>
                                    <Controller
                                        control={control}
                                        {...register('journeys.1.flight')}
                                        render={({ field }) => <TextField
                                            inputProps={{ maxLength: 8 }}
                                            value={flightNumber2}
                                            fullWidth
                                            label={translate('flight_info.placeholder')}
                                            placeholder="FLIGHT#"
                                            onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                                        />
                                        }
                                    />
                                </Grid>
                                <Grid md={2} xs={12} item>
                                    <Controller
                                        control={control}
                                        defaultValue={flight2DepartureDate}
                                        {...register('journeys.1.stops.departure.date')}
                                        render={({ field }) => {
                                          if (!moment.isMoment(field.value) && field.value) {
                                            field.value = moment(field.value);
                                          }

                                          return <DatePicker
                                                sx={{ width: { xs: '100%', md: 'inherit' } }}
                                                shouldDisableDate={booker?.company?.roles?.includes('customer') ? null : shouldDisableDate}
                                                format={'MMMM Do YYYY'}
                                                label={'Departure Date'}
                                                disablePast
                                                slots={{
                                                  openPickerIcon: () => <CalendarMonthIcon
                                                        sx={{ color: 'primary.main' }}/>,
                                                }}
                                                slotProps={{
                                                  textField: (params) => <TextField {...params} fullWidth
                                                                                      color={'secondary'}
                                                                                      size={'medium'}/>,
                                                }}
                                                {...field}
                                                onChange={() => false}
                                                onAccept={(newValue) => field.onChange(newValue)}
                                            />;
                                        }
                                        }
                                    />

                                </Grid>
                            </Grid>
                        </Box>
                        {secondFlightDetails && <><Ticket reflectColor={'white.main'} backgroundColor={'grey.100'}
                                                          sx={{ borderColor: 'grey.200' }}>
                            <TicketContent>
                                <Grid container>
                                    <Grid md={1} xs={12} textAlign={'left'}>

                                        <Box textAlign={'left'}>
                                            <CsTypography
                                                weight={'bold'} translate={false}>{secondFlightDetails.departureAirport.iata}</CsTypography>
                                            <Box/>
                                            <CsTypography
                                                size={'tinyText'} translate={false}>{secondFlightDetails.departureAirport.iata}</CsTypography>
                                        </Box>
                                        <Box textAlign={'left'} mt={2}>
                                            <CsTypography
                                                noWrap weight={'bold'}>{moment(secondFlightDetails.departureDate)
                                                  .format('hh:mm A')}</CsTypography>
                                            <Box/>
                                            <CsTypography
                                                noWrap size={'tinyText'}>{moment(secondFlightDetails.departureDate)
                                                  .format('LL')}</CsTypography>
                                        </Box>
                                    </Grid>
                                    <Grid md={10} xs={12} textAlign={'center'} position={'relative'}>
                                        <PulsingBlob right={20} top={10}/>
                                        <Box borderTop={'dashed 1px #ccc'}
                                             textAlign={'center'}
                                             position={'relative'}
                                             height={'0px'}
                                             mt={3}
                                             mr={5}
                                        >
                                            <FlightIcon color={'secondary'} sx={{
                                              verticalAlign: 'bottom',
                                              mr: 1,
                                              transform: 'rotate(90deg)',
                                              bottom: '-14px',
                                              position: 'absolute',
                                            }}/>
                                        </Box>
                                        <PulsingBlob left={0} top={10}/>

                                        <Box display={'inline-block'} mt={3}>
                                            <CsTypography size={'tinyText'}>{secondFlightDuration}</CsTypography>
                                            <Box mb={1}/>
                                            <CsTypography
                                                weight={'bold'}>{secondFlightDetails.carrierFsCode} {secondFlightDetails.flightNumber}</CsTypography>
                                        </Box>
                                    </Grid>
                                    <Grid md={1} xs={12} textAlign={'right'}>

                                        <Box textAlign={'right'}>
                                            <CsTypography
                                                weight={'bold'} translate={false}>{secondFlightDetails.arrivalAirport.iata}</CsTypography>
                                            <Box/>
                                            <CsTypography
                                                size={'tinyText'}>{secondFlightDetails.arrivalAirport.city}</CsTypography>
                                        </Box>
                                        <Box textAlign={'right'} mt={2}>
                                            <CsTypography
                                                noWrap
                                                weight={'bold'}>{moment(secondFlightDetails.arrivalDate)
                                                  .format('hh:mm A')}</CsTypography>
                                            <Box/>
                                            <CsTypography
                                                noWrap
                                                size={'tinyText'}>{moment(secondFlightDetails.arrivalDate)
                                                  .format('LL')}</CsTypography>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </TicketContent>
                        </Ticket>
                            <Box mb={5}/>
                            <Grid container spacing={10}>
                                <Grid item md={6}>
                                    <CsTypography size={'extraSmall'}>Departure Terminal</CsTypography>
                                    <Box mb={3}/>
                                    <CsBaseSelect
                                        value={secondDepartureTerminal}
                                        options={secondFlightDetails.departureAirport.terminals.map((terminal) => ({
                                          label: terminal.terminal_name,
                                          value: terminal.id,
                                        }))}/>
                                </Grid>
                                <Grid item md={6}>
                                    <CsTypography size={'extraSmall'}>Arrival Terminal</CsTypography>
                                    <Box mb={3}/>
                                    <CsBaseSelect
                                        value={secondArrivalTerminal}
                                        options={secondFlightDetails.arrivalAirport.terminals.map((terminal) => ({
                                          label: terminal.terminal_name,
                                          value: terminal.id,
                                        }))}/>

                                </Grid>
                            </Grid>
                        </>}
                    </Box>
                </>}
                <Box my={7} bgcolor={'secondary.main'} color={'white.main'} p={5} borderRadius={2.5}
                     textAlign={'center'}>
                    <CsTypography>hint.book_pax</CsTypography>
                </Box>

                {firstFlightDetails && <ServiceList
                    type={'departure'}
                    terminal={firstDepartureTerminal}
                    defaultExpanded={stopType === 'departure'}
                    airport={firstFlightDetails.departureAirport}
                    onAdd={(selectedServices: any) => addService('departure', selectedServices, 0)}
                />}

                {firstFlightDetails && stopType !== 'connection' && <ServiceList
                    type={'arrival'}
                    terminal={firstArrivalTerminal}
                    defaultExpanded={stopType === 'arrival'}
                    airport={firstFlightDetails.arrivalAirport}
                    onAdd={(selectedServices: any) => addService('arrival', selectedServices, 0)}
                />}

                {secondFlightDetails && stopType === 'connection'
                    && <ServiceList
                        type={'connection'}
                        terminal={secondDepartureTerminal}
                        defaultExpanded={stopType === 'connection'}
                        airport={secondFlightDetails.departureAirport}
                        onAdd={(selectedServices: any) => {
                          addService('arrival', selectedServices, 0);
                          addService('departure', selectedServices, 1);
                        }}
                    />}

                {secondFlightDetails && stopType === 'connection'
                    && <ServiceList
                        type={'arrival'}
                        terminal={secondArrivalTerminal}
                        airport={secondFlightDetails.arrivalAirport}
                        onAdd={(selectedServices: any) => addService('arrival', selectedServices, 1)}
                    />}
                <Box mt={7} textAlign={'center'}>
                    <GButton
                        onClick={() => {
                          setLoading(true);
                          handleSubmit();
                        }}
                        loading={loading}
                        disabled={(!isConnectionFlight && stopType === 'connection') || (journeys?.length && !isServiceAdded(journeys))}>buttons.add_service_cart</GButton>
                </Box>

            </CardContent>
        </PaddedBox>
        <Footer mt={30}/>
    </div>;
}

export default forwardRef(BookingForm);

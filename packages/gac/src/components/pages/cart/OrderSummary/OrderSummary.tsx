import React, { useEffect, useRef, useState } from 'react';
import {
  Accordion as AccordionMui,
  AccordionDetails,
  AccordionSummary as AccordionSummaryMui,
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField as MuiTextField,
  Tooltip,
} from '@mui/material';
import FlightIcon from '@mui/icons-material/Flight';
import SwapVerticalCircleIcon from '@mui/icons-material/SwapVerticalCircle';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import PulsingBlob from 'gac/src/components/elements/PulseDot';
import GButton from 'gac/src/components/elements/GButton/GButton';
import { styled } from '@/theme/proxy/style';
import CurrencySwitcher from 'gac/src/components/elements/CurrencySwitcher';
import { usePathname, useRouter } from 'next/navigation';
import { getRate } from '@/services/booking/booking';
import { BillingType, CurrencyType, LocationDataType } from '@/types/rate';
import { BookingType, JourneyType } from '@/types/booking';
import { getRate as getServiceRate } from 'gac/src/lib/services';
import { NumericFormat } from 'react-number-format';
import BookingInstructions from 'gac/src/components/pages/BookingInstructions';
import bookingSchema from 'gac/src/services/booking/schema';
import request from 'gac/src/services/request';
import { translate } from '@/lib/i18n';
import HelpIcon from '@mui/icons-material/Help';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';

interface OrderSummaryProps {
    journeys: JourneyType[];
    isValid: boolean;
}

const TextField = styled(MuiTextField)(() => ({
  '& .MuiInputBase-root': {
    backgroundColor: 'white',
    overflow: 'hidden',
    '& input': {},
  },
}));
const Accordion = styled(AccordionMui)(() => ({
  backgroundColor: 'transparent',
  boxShadow: 'none',
  '&.Mui-expanded': {
    margin: 0,
  },
}));

const AccordionSummary = styled(AccordionSummaryMui)(() => ({
  '& .MuiAccordionSummary-content': {
    display: 'block',
    margin: 0,
  },
  '&.Mui-expanded': {
    margin: '0!important',
  },
}));

export default function OrderSummary({
  journeys,
  isValid,
}: OrderSummaryProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = React.useState<boolean>(true);
  const [currentCurrency, setCurrentCurrency] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [promo, setPromo] = useState<any>('');
  const [journeysNew, setJourneysNew] = useState<any>([]);
  const [currentPromo, setCurrentPromo] = useState<any>('');
  const [rate, setRate] = useState<{
        billing: BillingType,
        currency: CurrencyType,
        locationTotal: LocationDataType[]
    } | null>(null);
  const [serviceRates, setServiceRates] = React.useState<any>([]);
  const bookingInstructionRef = useRef(null);
  const router = useRouter();
  const { booker, loading: bookerLoading } = useBooker();

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const changePromo = (value: string) => {
    setPromo(value);
  };
  const handlePromo = () => {
    localStorage.setItem('promo', promo);
    setCurrentPromo(promo);

    const savedJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');

    savedJourneys.forEach((currentJourneys) => {
      const arrivalServices = currentJourneys.stops?.arrival?.services ?? [];
      const departureServices = currentJourneys.stops?.departure?.services ?? [];

      arrivalServices.forEach((service: any, serviceIndex: number) => {
        service?.fields?.forEach((field, fieldIndex) => {
          if (field.name === 'promo') {
            arrivalServices[serviceIndex].fields[fieldIndex].value = promo;
          }
        });
      });

      departureServices.forEach((service: any, serviceIndex: number) => {
        service?.fields?.forEach((field, fieldIndex) => {
          if (field.name === 'promo') {
            departureServices[serviceIndex].fields[fieldIndex].value = promo;
          }
        });
      });
    });

    localStorage.setItem('journeys', JSON.stringify(savedJourneys));
    setJourneysNew(savedJourneys);
  };

  useEffect(() => {
    if (journeysNew.length && !bookerLoading) {
      setLoading(true);
      getRate({
        currencyId: currentCurrency,
        companyId: booker?.company?.id ?? 99,
        bookerId: booker?.id ?? 1,
        promoCode: currentPromo,
        journeys: journeysNew,
      })
        .then((data) => {
          setRate(data.data.data);
        })
        .finally(() => {
          setLoading(false);
        });
      journeys.map((journey, index) => {
        getServiceRate(journey.stops.arrival.terminalId, journey.stops.arrival.services, currentCurrency)
          .then((a) => {
            setServiceRates((currentServiceRates: any) => {
              const updatedServiceRates = [...currentServiceRates];

              if (!updatedServiceRates[index]) {
                updatedServiceRates[index] = {
                  arrival: { [journey.stops.arrival.terminalId]: a },
                  departure: {},
                };
              } else {
                updatedServiceRates[index].arrival[journey.stops.arrival.terminalId] = a;
              }
              return updatedServiceRates;
            });
          });

        getServiceRate(journey.stops.departure.terminalId, journey.stops.departure.services, currentCurrency)
          .then((a) => {
            setServiceRates((currentServiceRates: any) => {
              const updatedServiceRates = [...currentServiceRates];

              if (!updatedServiceRates[index]) {
                updatedServiceRates[index] = {
                  departure: { [journey.stops.departure.terminalId]: a },
                  arrival: {},
                };
              } else {
                updatedServiceRates[index].departure[journey.stops.departure.terminalId] = a;
              }
              return updatedServiceRates;
            });
          });
      });
    } else {
      setRate(null);
      setServiceRates([]);
    }
  }, [journeysNew, currentCurrency, currentPromo, bookerLoading]);

  useEffect(() => {
    setJourneysNew(journeys);
  }, [journeys]);

  const getServiceIndividualRate = (index, stopType, terminalId, serviceId) => {
    const availableRate = serviceRates[index]?.[stopType]?.[terminalId]?.[serviceId];

    if (availableRate) {
      return `${availableRate.currency.symbol + availableRate.price} ${availableRate.currency.code}`;
    }
    return 'N/A';
  };

  const handelCurrencyChange = (a) => {
    setCurrentCurrency(a?.id);
  };
  const handleCheckout = () => {
    if (pathname === '/booking-details') {
      bookingInstructionRef.current?.handleOpen();
    } else {
      router.push('/booking-details');
    }
  };
  const handelClose = async (type: string) => {
    if (pathname === '/booking-details' && type === 'agree') {
      const data: BookingType = {};

      data.journeys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
      data.currencyId = currentCurrency;

      return bookingSchema
        .validate(data)
        .then(() => request({
          path: 'booker/bookings',
          data,
          method: 'POST',
          requestType: 'json',
        })
          .then((a) => {
            localStorage.setItem('bookingId', a.data.data.id);
            router.push('/checkout');
            localStorage.removeItem('journeys');
          }));
    }
  };

  useEffect(() => {
    setPromo(localStorage.getItem('promo'));
    setCurrentPromo(localStorage.getItem('promo'));
  }, []);

  return <Card sx={{
    backgroundColor: 'secondary.main',
    borderRadius: '10px',
  }}>

        <BookingInstructions ref={bookingInstructionRef} handleClose={handelClose}/>
        <CardHeader
            sx={{ backgroundColor: 'secondary.dark' }}
            title={

                <Box
                    sx={{ display: 'flex' }}
                >
                    <Box sx={{ width: '100%' }}>
                        <CsTypography

                            weight={'bold'}
                            size={'mediumLarge'}
                            color={'white.main'}
                            component={'div'}
                        >
                            headings.order_summary
                        </CsTypography>
                    </Box>
                    <CurrencySwitcher onChange={handelCurrencyChange} sx={{ flexShrink: 0 }}/>
                </Box>
            }
        />

        {journeys.map((journey, index) => {
          const isConnection = journey.stops.arrival.connection;
          const isLastFlight = index === journeys.length - 1;
          const nextFlight = isLastFlight ? null : journeys[index + 1];
          const isPreviousConnection = !!journeys[index - 1]?.stops.arrival.connection;

          if (isConnection && nextFlight) {
            return (
                    <Box
                        key={index}
                        sx={{
                          background: '#FFFFFF1A',
                          borderRadius: 3,
                          p: 5,
                          pt: 12,
                          m: 5,
                          mb: 0,
                        }}
                    >
                        <Accordion expanded={expanded} onChange={handleChange(!expanded)} sx={{ p: '10px' }}>
                            <AccordionSummary>
                                <Box>
                                    <Grid container>
                                        <Grid md={3} xs={12} textAlign={'left'}>
                                            <Box textAlign={'left'} display={'inline-block'}>
                                                <CsTypography weight={'bold'} color={'white.main'} translate={false}>
                                                    {journey.flightDetails.departureAirport.iata}
                                                </CsTypography>
                                                <Box/>
                                                <CsTypography size={'tinyText'} color={'white.main'}>
                                                    {journey.flightDetails.departureAirport.city}
                                                </CsTypography>
                                            </Box>
                                        </Grid>
                                        <Grid md={6} xs={12} textAlign={'center'} position={'relative'}>
                                            <PulsingBlob right={20} top={10} color={'white.main'}/>
                                            <Box
                                                borderTop={'dashed 1px #ccc'}
                                                textAlign={'center'}
                                                position={'relative'}
                                                height={'0px'}
                                                mt={3}
                                                mr={5}
                                            >
                                                <FlightIcon
                                                    color={'white'}
                                                    sx={{
                                                      verticalAlign: 'bottom',
                                                      mr: 1,
                                                      transform: 'rotate(90deg)',
                                                      bottom: '-14px',
                                                      position: 'absolute',
                                                    }}
                                                />
                                            </Box>
                                            <PulsingBlob left={0} top={10} color={'white.main'}/>
                                            <Box mt={-9}>
                                                <CsTypography
                                                    weight={'bold'}
                                                    color={'white.main'}
                                                    style={{
                                                      display: 'block',
                                                      marginTop: '-10px',
                                                      marginBottom: '25px',
                                                    }}
                                                >
                                                    {journey.flight}
                                                </CsTypography>
                                                <CsTypography size={'tinyText'} color={'white.main'}>
                                                    {journey.flightDuration}
                                                </CsTypography>
                                            </Box>
                                        </Grid>
                                        <Grid md={3} xs={12} textAlign={'right'}>
                                            <Box textAlign={'right'} display={'inline-block'}>
                                                <CsTypography weight={'bold'} color={'white.main'} translate={false}>
                                                    {journey.flightDetails.arrivalAirport.iata}
                                                </CsTypography>
                                                <Box/>
                                                <CsTypography size={'tinyText'} color={'white.main'}>
                                                    {journey.flightDetails.arrivalAirport.city}
                                                </CsTypography>
                                            </Box>
                                        </Grid>
                                    </Grid>

                                    {journey.stops.arrival.connection && journeys[index + 1] && <>
                                        <Box
                                            borderTop={'dotted 2px'}
                                            position={'relative'}
                                            height={'0px'}
                                            my={6}
                                            mb={12}
                                            mx={1}
                                            sx={{ borderTop: '1px #FFFFFF33 dashed' }}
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
                                            <Grid md={3} xs={12} textAlign={'left'}>
                                                <Box textAlign={'left'} display={'inline-block'}>
                                                    <CsTypography weight={'bold'} color={'white.main'} translate={false}>
                                                        {journeys[index + 1].flightDetails.departureAirport.iata}
                                                    </CsTypography>
                                                    <Box/>
                                                    <CsTypography size={'tinyText'} color={'white.main'}>
                                                        {journeys[index + 1].flightDetails.departureAirport.city}
                                                    </CsTypography>
                                                </Box>
                                            </Grid>
                                            <Grid md={6} xs={12} textAlign={'center'} position={'relative'}>
                                                <PulsingBlob right={20} top={10} color={'white.main'}/>
                                                <Box
                                                    borderTop={'dashed 1px #ccc'}
                                                    textAlign={'center'}
                                                    position={'relative'}
                                                    height={'0px'}
                                                    mt={3}
                                                    mr={5}
                                                >
                                                    <FlightIcon
                                                        color={'white'}
                                                        sx={{
                                                          verticalAlign: 'bottom',
                                                          mr: 1,
                                                          transform: 'rotate(90deg)',
                                                          bottom: '-14px',
                                                          position: 'absolute',
                                                        }}
                                                    />
                                                </Box>
                                                <PulsingBlob left={0} top={10} color={'white.main'}/>
                                                <Box mt={-9}>
                                                    <CsTypography
                                                        weight={'bold'}
                                                        color={'white.main'}
                                                        style={{
                                                          display: 'block',
                                                          marginTop: '-10px',
                                                          marginBottom: '25px',
                                                        }}
                                                    >
                                                        {journeys[index + 1].flight}
                                                    </CsTypography>
                                                    <CsTypography size={'tinyText'} color={'white.main'}>
                                                        {journeys[index + 1].flightDuration}
                                                    </CsTypography>
                                                </Box>
                                            </Grid>
                                            <Grid md={3} xs={12} textAlign={'right'}>
                                                <Box textAlign={'right'} display={'inline-block'}>
                                                    <CsTypography weight={'bold'} color={'white.main'} translate={false}>
                                                        {journeys[index + 1].flightDetails.arrivalAirport.iata}
                                                    </CsTypography>
                                                    <Box/>
                                                    <CsTypography size={'tinyText'} color={'white.main'}>
                                                        {journeys[index + 1].flightDetails.arrivalAirport.city}
                                                    </CsTypography>
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </>}

                                </Box>
                            </AccordionSummary>
                            <AccordionDetails sx={{ pt: 0 }}>
                                <Box my={7} sx={{ borderTop: '1px #FFFFFF33 dashed' }}/>
                                <CsTypography color={'white.main'}>
                                    <Box>
                                        <CsTypography weight={'bold'} color={'white.main'}>
                                            Services at {journey.flightDetails.departureAirport.city} (Departure)
                                        </CsTypography>
                                        {(journey.stops.departure.services ?? []).map((service) => (
                                            <Grid container my={2}>
                                                <Grid md={6} xs={12} item>
                                                    <CsTypography>{service.service?.serviceName}</CsTypography>
                                                </Grid>
                                                <Grid md={6} xs={12} item textAlign={'right'}>
                                                    <CsTypography color={'white'} weight={'semiBold'}>
                                                        {getServiceIndividualRate(index, 'departure', journey.stops.departure.terminalId, service.serviceId)}
                                                    </CsTypography>
                                                </Grid>
                                            </Grid>))}
                                        <Box mb={5}/>
                                        <CsTypography weight={'bold'} color={'white.main'}>
                                            Services
                                            at {journeys[index + 1].flightDetails.departureAirport.city} (Connection)
                                        </CsTypography>
                                        {(journeys[index + 1].stops.departure.services ?? []).map((service) => (
                                            <Grid container my={2}>
                                                <Grid md={6} xs={12} item>
                                                    <CsTypography>{service.service?.serviceName}</CsTypography>
                                                </Grid>
                                                <Grid md={6} xs={12} item textAlign={'right'}>
                                                    <CsTypography color={'white'} weight={'semiBold'}>
                                                        {getServiceIndividualRate(index + 1, 'departure', journeys[index + 1].stops.departure.terminalId, service.serviceId)}
                                                    </CsTypography>
                                                </Grid>
                                            </Grid>))}
                                        <Box mb={5}/>
                                        <CsTypography weight={'bold'} color={'white.main'}>
                                            Services
                                            at {journeys[index + 1].flightDetails.arrivalAirport.city} (Arrival)
                                        </CsTypography>
                                        {(journeys[index + 1].stops.arrival.services ?? []).map((service) => (
                                            <Grid container my={2}>
                                                <Grid md={6} xs={12} item>
                                                    <CsTypography>{service.service?.serviceName}</CsTypography>
                                                </Grid>
                                                <Grid md={6} xs={12} item textAlign={'right'}>
                                                    <CsTypography color={'white'} weight={'semiBold'}>
                                                        {getServiceIndividualRate(index + 1, 'arrival', journeys[index + 1].stops.arrival.terminalId, service.serviceId)}
                                                    </CsTypography>
                                                </Grid>
                                            </Grid>))}
                                    </Box>
                                </CsTypography>
                            </AccordionDetails>
                        </Accordion>
                    </Box>
            );
          }
          if (!isPreviousConnection) {
            return <Box
                    key={index}
                    sx={{
                      background: '#FFFFFF1A',
                      borderRadius: 3,
                      p: 5,
                      pt: 12,
                      m: 5,
                      mb: 0,
                    }}
                >
                    <Accordion expanded={expanded} onChange={handleChange(!expanded)} sx={{ p: '10px' }}>
                        <AccordionSummary>
                            <Box>
                                <Grid container>
                                    <Grid md={3} xs={12} textAlign={'left'}>
                                        <Box textAlign={'left'} display={'inline-block'}>
                                            <CsTypography weight={'bold'} color={'white.main'} translate={false}>
                                                {journey.flightDetails.departureAirport.iata}
                                            </CsTypography>
                                            <Box/>
                                            <CsTypography size={'tinyText'} color={'white.main'}>
                                                {journey.flightDetails.departureAirport.city}
                                            </CsTypography>
                                        </Box>
                                    </Grid>
                                    <Grid md={6} xs={12} textAlign={'center'} position={'relative'}>
                                        <PulsingBlob right={20} top={10} color={'white.main'}/>
                                        <Box
                                            borderTop={'dashed 1px #ccc'}
                                            textAlign={'center'}
                                            position={'relative'}
                                            height={'0px'}
                                            mt={3}
                                            mr={5}
                                        >
                                            <FlightIcon
                                                color={'white'}
                                                sx={{
                                                  verticalAlign: 'bottom',
                                                  mr: 1,
                                                  transform: 'rotate(90deg)',
                                                  bottom: '-14px',
                                                  position: 'absolute',
                                                }}
                                            />
                                        </Box>
                                        <PulsingBlob left={0} top={10} color={'white.main'}/>
                                        <Box mt={-9}>
                                            <CsTypography
                                                weight={'bold'}
                                                color={'white.main'}
                                                style={{
                                                  display: 'block',
                                                  marginTop: '-10px',
                                                  marginBottom: '25px',
                                                }}
                                            >
                                                {journey.flight}
                                            </CsTypography>
                                            <CsTypography size={'tinyText'} color={'white.main'}>
                                                {journey.flightDuration}
                                            </CsTypography>
                                        </Box>
                                    </Grid>
                                    <Grid md={3} xs={12} textAlign={'right'}>
                                        <Box textAlign={'right'} display={'inline-block'}>
                                            <CsTypography weight={'bold'} color={'white.main'} translate={false}>
                                                {journey.flightDetails.arrivalAirport.iata}
                                            </CsTypography>
                                            <Box/>
                                            <CsTypography size={'tinyText'} color={'white.main'}>
                                                {journey.flightDetails.arrivalAirport.city}
                                            </CsTypography>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Box>
                        </AccordionSummary>
                        <AccordionDetails sx={{ pt: 0 }}>
                            <Box my={7} sx={{ borderTop: '1px #FFFFFF33 dashed' }}/>
                            <CsTypography color={'white.main'}>
                                <Box>
                                    <CsTypography weight={'bold'} color={'white.main'}>
                                        Services at {journey.flightDetails.departureAirport.city}(Departure)
                                    </CsTypography>
                                    {(journey.stops.departure.services ?? []).map((service) => (<Grid container my={2}>
                                        <Grid md={6} xs={12} item>
                                            <CsTypography>{service.service?.serviceName}</CsTypography>
                                        </Grid>
                                        <Grid md={6} xs={12} item textAlign={'right'}>
                                            <CsTypography color={'white'} weight={'semiBold'}>
                                                {getServiceIndividualRate(index, 'departure', journey.stops.departure.terminalId, service.serviceId)}
                                            </CsTypography>
                                        </Grid>
                                    </Grid>))}

                                    <Box mb={5}/>
                                    <CsTypography weight={'bold'} color={'white.main'}>
                                        Services at {journey.flightDetails.arrivalAirport.city} (Arrival)
                                    </CsTypography>
                                    {(journey.stops.arrival.services ?? []).map((service) => (<Grid container my={2}>
                                        <Grid md={6} xs={12} item>
                                            <CsTypography>{service.service?.serviceName}</CsTypography>
                                        </Grid>
                                        <Grid md={6} xs={12} item textAlign={'right'}>
                                            <CsTypography color={'white'} weight={'semiBold'}>
                                                {getServiceIndividualRate(index, 'arrival', journey.stops.arrival.terminalId, service.serviceId)}
                                            </CsTypography>
                                        </Grid>
                                    </Grid>))}
                                </Box>
                            </CsTypography>
                        </AccordionDetails>
                    </Accordion>
                </Box>;
          }
          return null;
        })}

        <CardContent>
            <Box
                sx={{
                  p: 5,
                  mx: 2,
                  pb: 0,
                  color: 'white.main',
                }}
            >
                <CsTypography weight={'bold'} color={'white.main'}>
                    billing.fare_summary
                </CsTypography>
                {rate?.locationTotal.map((item, index) => {
                  if (!journeys[index]) {
                    return null;
                  }

                  return (<Grid container my={2}>
                        <Grid md={6} xs={12} item>
                            <CsTypography translate={false}>
                                {journeys[index].flightDetails.departureAirport.iata} - {journeys[index].flightDetails.arrivalAirport.iata}
                            </CsTypography>
                        </Grid>
                        <Grid md={6} xs={12} item textAlign={'right'}>
                            <CsTypography
                                color={'white.main'}>
                                <NumericFormat
                                    value={+item.departure.value + +item.arrival.value}
                                    displayType="text"
                                    thousandSeparator
                                    decimalScale={2}
                                    prefix={rate?.currency.symbol}
                                    suffix={` ${rate?.currency.code}`}
                                />
                            </CsTypography>
                        </Grid>
                    </Grid>);
                })}
                <Box mb={5}/>
                <Grid container my={2}>
                    <Grid md={6} xs={12} item>
                        <CsTypography>
                            billing.ad_hour_charge
                        </CsTypography>
                    </Grid>
                    <Grid md={6} xs={12} item textAlign={'right'}>
                        <CsTypography
                            color={'white.main'}>
                            <NumericFormat
                                value={rate?.billing.addHrsCharge}
                                displayType="text"
                                thousandSeparator
                                decimalScale={2}
                                prefix={rate?.currency.symbol}
                                suffix={` ${rate?.currency.code}`}
                            />
                        </CsTypography>
                    </Grid>
                </Grid>
                <Grid container my={2}>
                    <Grid md={6} xs={12} item>
                        <CsTypography>
                            billing.surcharge
                        </CsTypography>
                    </Grid>
                    <Grid md={6} xs={12} item textAlign={'right'}>
                        <CsTypography
                            color={'white.main'}>
                            <NumericFormat
                                value={rate?.billing.surcharge}
                                displayType="text"
                                thousandSeparator
                                decimalScale={2}
                                prefix={rate?.currency.symbol}
                                suffix={` ${rate?.currency.code}`}
                            />
                        </CsTypography>
                    </Grid>
                </Grid>
                {rate?.billing.totalDiscount ? <Grid container my={2}>
                    <Grid md={6} xs={12} item>
                        <CsTypography>
                            Total Discount
                        </CsTypography>
                        <Tooltip
                            title={translate(rate?.billing?.tenantDiscounts.map((item: any) => item.label).join('\n') ?? '')}
                            arrow placement={'top'}>
                            <HelpIcon fontSize={'small'} color={'white'}
                                      sx={{
                                        ml: '10px!important',
                                        cursor: 'pointer',
                                        verticalAlign: 'bottom',
                                      }}/>
                        </Tooltip>
                    </Grid>
                    <Grid md={6} xs={12} item textAlign={'right'}>
                        <CsTypography
                            color={'white.main'}>
                            <NumericFormat
                                value={rate?.billing.totalDiscount}
                                displayType="text"
                                thousandSeparator
                                decimalScale={2}
                                prefix={rate?.currency.symbol}
                                suffix={` ${rate?.currency.code}`}
                            />
                        </CsTypography>
                    </Grid>
                </Grid> : null}
                <Box mb={5}/>

                <Grid container mt={2} mb={7}>
                    <Grid md={6} xs={12} item>
                        <CsTypography weight={'bold'}>billing.total</CsTypography>
                    </Grid>
                    <Grid md={6} xs={12} item textAlign={'right'}>
                        <CsTypography weight={'bold'} color={'white.main'}>
                            <NumericFormat
                                value={rate?.billing.grandTotal}
                                displayType="text"
                                thousandSeparator
                                decimalScale={2}
                                prefix={rate?.currency.symbol}
                                suffix={` ${rate?.currency.code}`}
                            />
                        </CsTypography>
                    </Grid>
                </Grid>

                <Grid container mt={2} mb={7} spacing={3}>
                    <Grid md={8} xs={12} item>
                        <TextField
                            onChange={(e: any) => changePromo(e.target.value.toUpperCase())}
                            placeholder={translate('placeholders.promo')}
                            fullWidth
                            size={'medium'}
                            sx={{ color: 'white.main' }}
                            value={promo}
                        />
                    </Grid>
                    <Grid md={4} xs={12} item>
                        <GButton fullWidth onClick={handlePromo}>
                            <CsTypography
                                weight={'semiBold'}
                                color={'white.main'}
                            >
                                buttons.apply
                            </CsTypography>
                        </GButton>
                    </Grid>
                </Grid>
                <GButton
                    fullWidth
                    onClick={handleCheckout}
                    loading={loading}
                    disabled={!isValid || loading || +(rate?.billing.grandTotal ?? 0) < 1}
                >
                    <CsTypography weight={'semiBold'} color={'white.main'}>
                        buttons.checkout
                    </CsTypography>
                </GButton>
            </Box>
        </CardContent>
    </Card>;
}

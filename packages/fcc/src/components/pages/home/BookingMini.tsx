import * as React from 'react';
import { useState } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { Theme } from '@mui/system';
import {
  Box,
  CardContent,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  RadioProps,
  Stack,
  TextField,
  Tooltip,
} from '@mui/material';
import GButton from 'gac/src/components/elements/GButton/GButton';
import Image from 'next/image';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import ConnectingAirportsIcon from '@mui/icons-material/ConnectingAirports';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PassengersPicker from 'gac/src/components/pages/home/PassengersPicker';
import HelpIcon from '@mui/icons-material/Help';
import querystring from 'qs';
import { styled } from '@/theme/proxy/style';
import { shouldDisableDate } from '@/services/helper';
import { translate } from '@/lib/i18n';
import LongArrow from '../../../../public/icons/long-arrow.svg';

const CardHeaderStyled = styled(CardHeader)(({ theme }: { theme: Theme }) => ({
  padding: '7px 10px 7px 10px',
  textAlign: 'center',
}));

function BpRadio(props: RadioProps | { label: string }) {
  return (
        <Radio
            disableRipple
            color="default"
            checkedIcon={<GButton size={'medium'}>
                <CsTypography weight={'regular'} size={'extraSmall'}>
                    {props.label}
                </CsTypography>
            </GButton>}
            icon={<GButton variant={'outlined'} size={'medium'}>
                <CsTypography weight={'regular'} size={'extraSmall'} color={'common.white'}>{props.label}</CsTypography>
            </GButton>}
            {...props}
        />
  );
}

export default function BookingMini() {
  const [stopType, setStopType] = useState('arrival');
  const [flight1DateOpen, setFlight1DateOpen] = useState(false);
  const [pax, setPax] = useState({
    adult: 1,
    child: 0,
    infant: 0,
    bags: 1,
  });

  const [flight1, setFlight1] = useState({
    number: '',
    date: '',
  });
  const [flight2, setFlight2] = useState({
    number: '',
    date: '',
  });

  const handleStopType = (_e, currentStopType) => {
    setStopType(currentStopType);
  };

  const handlePax = (pax) => {
    setPax(pax);
  };
  const handleFlight1 = (type: string, value: any) => {
    setFlight1({
      ...flight1,
      [type]: value,
    });
  };
  const handleFlight2 = (type: string, value: any) => {
    setFlight2({
      ...flight2,
      [type]: value,
    });
  };

  return (
        <Card sx={{
          backgroundColor: 'secondary.main',
          position: 'absolute',
          width: 'fill-available;',
          bottom: '-230px',
          overflow: 'visible',
        }}>
            <CardHeaderStyled
                title={<CsTypography size={'smallish'} weight={'bold'} textTransform={'uppercase'}
                                     color={'black.main'}>home.quote_section</CsTypography>}
                sx={{
                  backgroundColor: 'primary.main',
                  borderTopLeftRadius: '20px',
                  borderTopRightRadius: '20px',
                }}
            />

            <CardContent sx={{ p: '2.5rem!important' }}>
                <Grid container>
                    <Grid md={7} textAlign={'right'} sx={{
                      borderRight: 1,
                      borderColor: 'white.light',
                    }}>
                        <Box>
                            <FormControl>
                                <RadioGroup
                                    onChange={handleStopType}
                                    defaultValue="arrival"
                                    sx={{ flexDirection: 'row' }}
                                >
                                    <FormControlLabel
                                        value="arrival"
                                        control={<BpRadio
                                            label={<>
                                                <FlightTakeoffIcon sx={{
                                                  verticalAlign: 'bottom',
                                                  mr: 1,
                                                }}/>
                                                <CsTypography weight={'regular'}
                                                              size={'extraSmall'}>arrival</CsTypography>
                                            </>}/>}
                                        label={''}/>
                                    <FormControlLabel value="departure" control={<BpRadio
                                        value="departure"
                                        label={<>
                                            <FlightLandIcon
                                                sx={{
                                                  verticalAlign: 'bottom',
                                                  mr: 1,
                                                }}/>
                                            <CsTypography weight={'regular'}
                                                          size={'extraSmall'}>departure</CsTypography>
                                        </>}/>} label={''}/>
                                    <FormControlLabel value="connection" control={<BpRadio
                                        value="connection"
                                        label={<>
                                            <ConnectingAirportsIcon sx={{
                                              verticalAlign: 'bottom',
                                              mr: 1,
                                            }}/>
                                            <CsTypography weight={'regular'}
                                                          size={'extraSmall'}>connection</CsTypography>
                                        </>}/>} label={''}/>
                                </RadioGroup>
                            </FormControl>
                            <Box mb={4}/>
                            <Grid container spacing={6} pr={6}>
                                <Grid md={8} item>
                                    <TextField
                                        label={translate('flight_info.placeholder')}
                                        fullWidth
                                        inputProps={{ maxLength: 8 }}
                                        size={'medium'}
                                        value={flight1.number}
                                        onChange={(e) => handleFlight1('number', e.target.value.toUpperCase())}
                                        sx={{
                                          fieldset: { borderColor: 'white.light' },
                                          input: { color: 'white.main' },
                                        }}/>
                                </Grid>
                                <Grid md={4} item>
                                    <Stack direction={'row'} spacing={2}>
                                        <DatePicker
                                            disablePast
                                            label={translate('flight_info.departure_date')}
                                            format={'MMMM Do YYYY'}
                                            shouldDisableDate={shouldDisableDate}
                                            onChange={(value) => handleFlight1('date', value.format('YYYY-MM-DD'))}
                                            slots={{
                                              openPickerIcon: () => <CalendarMonthIcon color={'white'}/>,
                                            }}
                                            slotProps={{
                                              textField: {
                                                fullWidth: true,
                                                sx: {
                                                  fieldset: { borderColor: 'white.light' },
                                                  input: { color: 'white.main' },
                                                },
                                              },

                                            }}
                                        />
                                        <Tooltip title={translate('flight_info.departure_date_info')} arrow
                                                 placement={'top'}>
                                            <HelpIcon color={'white'} sx={{
                                              mt: '10px!important',
                                              cursor: 'pointer',
                                            }}/>
                                        </Tooltip>
                                    </Stack>
                                </Grid>
                            </Grid>
                            {stopType === 'connection' && <Grid container spacing={6} pr={6} mt={1}>
                                <Grid md={8} item>
                                    <TextField
                                        inputProps={{ maxLength: 8 }}
                                        label={translate('flight_info.placeholder')}
                                        fullWidth
                                        size={'medium'}
                                        value={flight2.number}
                                        onChange={(e) => handleFlight2('number', e.target.value.toUpperCase())}
                                        sx={{
                                          fieldset: { borderColor: 'white.light' },
                                          input: { color: 'white.main' },
                                        }}/>
                                </Grid>
                                <Grid md={4} item>
                                    <Stack direction={'row'} spacing={2}>
                                        <DatePicker
                                            label={'Departure Date'}
                                            format={'MMMM Do YYYY'}
                                            shouldDisableDate={shouldDisableDate}
                                            onChange={(value) => handleFlight2('date', value.format('YYYY-MM-DD'))}
                                            slots={{
                                              openPickerIcon: () => <CalendarMonthIcon color={'white'}/>,
                                              textField: (params) => <TextField {...params} fullWidth
                                                                                  size={'medium'}
                                                                                  sx={{
                                                                                    fieldset: { borderColor: 'white.light' },
                                                                                    input: { color: 'white.main' },
                                                                                  }}/>,
                                            }}/>
                                    </Stack>
                                </Grid>
                            </Grid>}
                        </Box>
                    </Grid>
                    <Grid md={5} textAlign={'center'}>

                        <Box pl={15}>
                            <CsTypography color={'common.white'}>
                                {translate('home.need_more_tips')}
                                <Tooltip
                                    title={translate('home.service_tips')}
                                    arrow placement={'top'}>
                                    <HelpIcon fontSize={'small'} color={'white'}
                                              sx={{
                                                cursor: 'pointer',
                                                ml: 2,
                                                verticalAlign: 'top',
                                              }}/>
                                </Tooltip>
                            </CsTypography>
                            <Box mb={4}/>

                            <Stack spacing={2} direction={'row'}>
                                <PassengersPicker
                                    fullWidth
                                    onChange={handlePax}
                                    adult={+pax.adult}
                                    child={+pax.child}
                                    infant={+pax.infant}
                                    bags={+pax.bags}
                                    main="adult"
                                    label={<CsTypography>adult</CsTypography>}/>
                                <PassengersPicker
                                    onChange={handlePax}
                                    adult={+pax.adult}
                                    child={+pax.child}
                                    infant={+pax.infant}
                                    bags={+pax.bags}
                                    main="bags"
                                    label={<CsTypography>bags</CsTypography>}
                                />
                            </Stack>
                            <Box mb={4}/>
                            <GButton
                                disabled={pax.adult < 1 || !flight1.number || !flight1.date}
                                href={`/booking?${querystring.stringify({
                                  ...pax,
                                  stopType,
                                  flight1,
                                  flight2,
                                }, { encode: false })}`}
                                noHover
                                fullWidth
                                size={'large'}
                                disableElevation
                                disableRipple>
                                {translate('search')}<Box component={'span'} mr={3}/><Image src={LongArrow}
                                                                                            alt={'long-arrow'}/>
                            </GButton>
                        </Box>

                    </Grid>
                </Grid>
            </CardContent>
        </Card>
  );
}

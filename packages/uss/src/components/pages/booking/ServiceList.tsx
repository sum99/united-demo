import React, { useEffect, useRef, useState } from 'react';
import {
  Accordion as MuiAccordion,
  AccordionDetails,
  AccordionProps,
  AccordionSummary,
  Alert,
  Box,
  ImageListItem as MuiImageListItem,
  Snackbar, useMediaQuery,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import ImageList from '@mui/material/ImageList';
import { getRate, getServiceImage } from 'gac/src/lib/services';
import { styled } from '@/theme/proxy/style';
import Image from 'next/image';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import { getTerminalServices } from '@/services/booking/booking';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckBoxIcon from '@mui/icons-material/CheckCircle';
import { useFormContext } from 'react-hook-form';
import { JourneyType } from '@/types/booking';
import { Help } from '@mui/icons-material';
import ServiceHelpDialog from '@/components/pages/booking/ServiceHelpDialog';
import { useTheme } from '@mui/material/styles';

const Accordion = styled((props: AccordionProps) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  boxShadow: 'none',
  border: `1px solid ${theme.palette.divider}`,
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&::before': {
    display: 'none',
  },
  '& .Mui-expanded .MuiTypography-root': {
    color: 'white',
  },
  '&:hover': {
    '& serviceHover': {
      display: 'inline-block',
    },
  },
}));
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

export default function ServiceList({
  type,
  terminal,
  airport,
  defaultExpanded,
  onAdd,
}) {
  const [snackErrorOpen, setSnackErrorOpen] = useState(false);
  const [error, setError] = useState('');
  const [openDepartureService, setIsOpenDepartureService] = useState(!!defaultExpanded);
  const [services, setServices] = useState([]);
  const [rates, setRates] = useState([]);
  const [selectedServices, setSelectedServices] = useState<any>([]);
  const { watch } = useFormContext();
  const journey: JourneyType = watch('journeys.0', null);
  const helpRef = useRef(null);
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));

  const fixFields = (serviceItems: any) => serviceItems.map((service: any) => {
    const updatedFields = service.fields.map((field: any) => {
      if (field.name === 'pax') {
        return {
          ...field,
          value: journey.adult + journey.child,
        };
      }
      if (field.name === 'bags') {
        return {
          ...field,
          value: journey.bagMedium,
        };
      }
      return field;
    });

    return {
      ...service,
      fields: updatedFields,
    };
  });

  const handleServiceHelp = (e: any, item: any) => {
    e.stopPropagation();
    helpRef.current?.handleOpen(item);
  };
  const handleAdd = (service: any) => {
    if (+(rates?.[service.serviceId]?.price) < 1) {
      setSnackErrorOpen(true);
      return setError('Please contact GAC service desk to get an exact quotation. You can email at customerservices@globalairportconcierge.com or call us on UK: +44 8000 124 007 US: +1 866 662 4952 ');
    }
    if (service.service.serviceName === 'Porter Service') {
      const meetAndAssistExist = selectedServices.find((item) => item.service.serviceName === 'Meet & Assist' || item.service.serviceName === 'United Signature Service');
      const unitedSignatureServiceExist = services.find((item) => item.service.serviceName === 'United Signature Service');

      if (!meetAndAssistExist && !unitedSignatureServiceExist) {
        setSnackErrorOpen(true);
        return setError('Please note that this service can not be booked as a standalone service. It has to be booked with the meet & assist service!');
      }

      if (!meetAndAssistExist && unitedSignatureServiceExist) {
        setSnackErrorOpen(true);
        return setError('Please note that this service can not be booked as a standalone service. It has to be booked with the United Signature Service or with our standard meet & assist service!');
      }
    }

    setSelectedServices((currentSelectedServices: any) => {
      const exists = currentSelectedServices.find(
        (s: any) => s.id === service.id,
      );

      if (exists) {
        let newList = currentSelectedServices.filter((s: any) => s.id !== service.id);

        if (service.service.serviceName === 'Meet & Assist' || service.service.serviceName === 'United Signature Service') {
          const porterServiceExist = selectedServices.find((item) => item.service.serviceName === 'Porter Service');
          if (porterServiceExist) {
            newList = newList.filter((s: any) => s.id !== porterServiceExist.id);
          }
        }

        return newList;
      }
      return [...currentSelectedServices, service];
    });
  };

  useEffect(() => {
    if (terminal) {
      getTerminalServices(terminal)
        .then((data) => {
          setServices(fixFields(data));
        });
    }
  }, [terminal]);

  useEffect(() => {
    if (services.length && terminal) {
      getRate(terminal, fixFields(services))
        .then((a) => {
          setRates(a);
        });
    }
  }, [services, journey.bagMedium, journey.adult, journey.child, journey.infant]);

  useEffect(() => {
    onAdd(selectedServices);
  }, [selectedServices]);

  useEffect(() => {
    setIsOpenDepartureService(defaultExpanded);
  }, [defaultExpanded]);

  return <>
        <ServiceHelpDialog ref={helpRef}/>
        <Accordion
            expanded={openDepartureService}
            sx={{
              borderRadius: '10px!important',
              overflow: 'hidden',
              marginBottom: '1rem',
            }}
            onChange={(_a, isOpen) => setIsOpenDepartureService(isOpen)}
        >
            <AccordionSummary
                expandIcon={<ExpandMoreIcon/>}
                sx={{
                  pl: 10,
                  backgroundColor: openDepartureService ? 'primary.main' : 'grey.300',
                }}
            >
                <Box sx={{ flexGrow: 1 }}>
                    <CsTypography weight={'bold'} size={'regular'}>Add {type} services for {airport.name}</CsTypography>
                </Box>
                <Box>
                    {selectedServices.length > 0
                        && <CsTypography size={'extraSmall'}>{selectedServices.length} <CsTypography style={{ marginLeft: 3 }}>Selected</CsTypography></CsTypography>}
                </Box>

            </AccordionSummary>
            <AccordionDetails sx={{
              backgroundColor: 'grey.300',
              p: 5,
              textAlign: 'center',
            }}>
                <Snackbar
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                    color={'error'}
                    open={snackErrorOpen}
                    autoHideDuration={6000}
                    onClose={() => setSnackErrorOpen(false)}
                >
                    <Alert
                        sx={{ width: '570px', textAlign: 'center' }}
                        severity="warning"
                        variant="filled"
                    >
                        <CsTypography>{error}</CsTypography>
                    </Alert>

                </Snackbar>
                <ImageList cols={matchDownMd ? 2 : 4} rowHeight={300} gap={20}>
                    {services.map((item) => (
                        <ImageListItem key={item.service.title}
                                       onClick={() => handleAdd(item)}
                                       sx={{
                                         overflow: 'hidden',
                                         borderRadius: 2.5,
                                         width: '100%',
                                         aspectRatio: '1 / 1',
                                         height: 'auto!important',
                                       }}>
                            <Image
                                src={getServiceImage(item.service)}
                                alt={item.service.title}
                                style={{ objectFit: 'cover' }}
                                fill
                            />
                            <Box zIndex={8} textAlign={'right'}>
                                <Box sx={{
                                  display: 'inline-block',
                                  width: '27px',
                                  height: '27px',
                                  borderRadius: '100%',
                                  zIndex: 6,
                                  margin: 3,
                                  backgroundColor: '#fff',
                                }}
                                     onClick={(e) => handleServiceHelp(e, item)}
                                >
                                    <Help/>
                                </Box>
                            </Box>
                            <Box
                                className={'serviceHover'}
                                sx={{
                                  display: 'none',
                                  height: '100%',
                                  width: '100%',
                                  position: 'absolute',
                                  textAlign: 'center',
                                  backgroundColor: `${theme.palette.primary.main}CC`,
                                  padding: 2,
                                  zIndex: 5,
                                }}>
                                <Box sx={{
                                  height: '100%',
                                  width: '100%',
                                  paddingTop: '30%',
                                  borderRadius: '10px!important',
                                }}>

                                    {selectedServices.find((selectedService) => selectedService.id === item.id)
                                      ? <CancelIcon color="error" fontSize="large"/>
                                      : <AddCircleIcon color="white" fontSize="large"/>
                                    }
                                    <Box/>
                                    <CsTypography size={'small'} weight={'bold'} color={'white.main'}>
                                       GAC {item.service.serviceName}
                                    </CsTypography>
                                    <Box/>
                                    <CsTypography size={'extraSmall'} weight={'bold'}
                                                  color={'white.main'}>{rates?.[item.service.id]?.price ? `${rates?.[item.service.id]?.price} ${rates?.[item.service.id]?.currency.code}` : ''}</CsTypography>
                                </Box>

                            </Box>
                            <ImageListItemBar
                                className={'serviceTitle'}
                                sx={{
                                  background: 'linear-gradient(0deg, #000000 0%, rgba(0, 0, 0, 0) 55%)',
                                  height: '100%',
                                }}
                                title={<CsTypography style={{ marginTop: '80%' }} textAlign={'center'}
                                                     component={'div'} size={'small'}
                                                     weight={'bold'}><CsTypography
                                    color={'white.main'}>GAC {item.service.serviceName}</CsTypography>
                                    {selectedServices.find((selectedService) => selectedService.serviceId === item.service.id)
                                        && <CheckBoxIcon color={'success'} sx={{ verticalAlign: 'middle' }}/>}

                                </CsTypography>}/>
                        </ImageListItem>
                    ))}
                </ImageList>
                <Box mt={7}/>
            </AccordionDetails>
        </Accordion>
    </>;
}

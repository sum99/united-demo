import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import {
  Accordion as AccordionMui,
  AccordionDetails,
  AccordionSummary as AccordionSummaryMui,
  Box,
} from '@mui/material';
import React from 'react';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import Register from 'gac/src/components/pages/auth/Register';
import BookerInfo from 'gac/src/components/elements/User/BookerInfo';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';

const Accordion = styled(AccordionMui)(() => ({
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

export default function BookerDetails({ booker }: any) {
  const { refresh, logout } = useBooker();

  const handleDone = () => {
    refresh();
  };
  const handleNew = () => {
    logout();
    refresh();
  };
  return (
        <Accordion
            defaultExpanded
            sx={{
              borderRadius: '10px!important',
              overflow: 'hidden',
            }}
        >
            <AccordionSummary expandIcon={<ExpandCircleDownIcon color={'primary'}/>}>
                <CsTypography weight={'bold'} size={'mediumLarge'} color={'secondary.main'}>
                    Booker&apos;s details
                </CsTypography>
                <Box mb={2}/>
            </AccordionSummary>
            <AccordionDetails sx={{ py: 5 }}>
                {
                    booker
                      ? <BookerInfo booker={booker} handleNew={handleNew}/>
                      : <Register handleDone={handleDone}/>
                }
            </AccordionDetails>
        </Accordion>
  );
}

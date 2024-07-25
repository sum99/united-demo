import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import {
  Accordion as AccordionMui,
  AccordionDetails,
  AccordionSummary as AccordionSummaryMui,
  Box,
} from '@mui/material';
import React, { useState } from 'react';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import Register from 'gac/src/components/pages/auth/Register';
import BookerInfo from 'gac/src/components/elements/User/BookerInfo';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';
import GuestRegister from '@/components/pages/auth/GuestRegister';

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
  const { refresh } = useBooker();
  const [editable, setEditable] = useState(false);

  const handleDone = () => {
    refresh();
    setEditable(false);
  };
  const handleNew = () => {
    setEditable(true);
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
                <CsTypography weight={'bold'} size={'smallish'} color={'secondary.main'}>
                    Guest&apos;s details
                </CsTypography>
                <Box mb={2}/>
            </AccordionSummary>
            <AccordionDetails sx={{ py: 5 }}>
                {
                   (booker && !editable)
                     ? <BookerInfo booker={booker} handleNew={handleNew}/>
                     : <GuestRegister handleDone={handleDone} booker={booker}/>
                }
            </AccordionDetails>
        </Accordion>
  );
}

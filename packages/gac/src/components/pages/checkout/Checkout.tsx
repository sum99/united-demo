import SplitForm from 'gac/src/components/pages/checkout/SplitForm';
import React, { useEffect, useState } from 'react';
import { clearCart, getBooking } from 'gac/src/services/booking/booking';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import GButton from 'gac/src/components/elements/GButton/GButton';
import { Box, Container } from '@mui/material';
import request from 'gac/src/services/request';
import { useRouter } from 'next/navigation';
import AliPayment from 'gac/src/components/pages/checkout/AliPayment';

export default function Checkout({ bookingId }) {
  const [booking, setBooking] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const confirmInvoiceBooking = async () => {
    setLoading(true);
    await request({
      method: 'post',
      path: `bookings/${bookingId}/checkout`,
    })
      .finally(() => {
        setLoading(false);
      });
    clearCart();
    router.push('/payment-status');
  };

  useEffect(() => {
    if (bookingId) {
      getBooking(bookingId).then((b) => {
        setBooking(b);
      });
    }
  }, [bookingId]);

  if (!booking || !bookingId) {
    return null;
  }

  return <>
        <Box p={4} sx={{ maxWidth: 'sm' }}>
            {process?.env?.NEXT_PUBLIC_CLIENT === 'CN' ? <AliPayment booking={booking} /> : booking.company?.roles?.includes('customer') && booking.company?.paymentType
              ? <CsTypography component="div" align="center">
                    <GButton
                        disabled={loading}
                        color="primary"
                        variant="contained"
                        onClick={confirmInvoiceBooking}
                    >
                        Confirm the Booking
                    </GButton>
                </CsTypography>
              : <SplitForm bookingId={bookingId} booking={booking}/>}
        </Box>
    </>;
}

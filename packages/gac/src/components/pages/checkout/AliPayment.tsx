import React, { useEffect, useRef, useState } from 'react';
import request from 'gac/src/services/request';
import { useFormContext } from 'react-hook-form';
import { BookingType } from '@/types/booking';
import { Box } from '@mui/material';
import Button from '@mui/material/Button';
import { translate } from '@/lib/i18n';

interface AliPaymentProps {
  booking?: any;
}

const AliPayment: React.FC<AliPaymentProps> = ({ booking }) => {
  const [loading, setLoading] = useState(false);
  const [paymentForm, setPaymentForm] = useState(null);
  const [actionUrl, setActionUrl] = useState(null);
  const [payableAmount, setPayableAmount] = useState<number>(0);
  const [currency, setCurrency] = useState(
    process.env.NEXT_PUBLIC_DEFAULT_CURRENCY ?? 'usd',
  );
  const formRef = useRef();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await request({
        method: 'POST',
        path: `bookings/${booking.id}/alipay-payment`,
        data: {
          currency,
          description: '',
          amount: payableAmount,
          callback: `${process.env.NEXT_PUBLIC_URL}/payment-status`,
        },
        requestType: 'json',
      });
      const { data } = response.data.data;

      setPaymentForm(data.redirect_form);

      const regex = /<form\b[^>]*\baction=['"]([^'"]+)['"]/i;
      const match = data.redirect_form.match(regex);
      if (match && match[1]) {
        setActionUrl(match[1]);
      }
    } catch (err: any) {
      // Translate error status if desired
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log(booking);
  }, [booking]);

  useEffect(() => {
    if (formRef.current && paymentForm) {
      formRef.current.submit();
    }
  }, [paymentForm]);

  useEffect(() => {
    setPayableAmount(+booking.billing.grandTotal - +booking.billing.totalPaid);
  }, [booking.billing.grandTotal, booking.billing.totalPaid]);

  useEffect(() => {
    if (booking.currency) {
      setCurrency(booking.currency.code);
    }
  }, [booking.currency]);

  return <>
      <Box sx={{ textAlign: 'center' }}>
        <form method='POST' action={actionUrl} dangerouslySetInnerHTML={{ __html: paymentForm }} ref={formRef} />
          <Button disabled={payableAmount < 1} onClick={handleSubmit} fullWidth loading={loading} color='info'>{translate("Pay")} {payableAmount} {currency}</Button>
      </Box>
    </>;
};

export default AliPayment;

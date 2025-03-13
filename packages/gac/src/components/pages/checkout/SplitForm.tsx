import React, { useEffect, useMemo, useState } from 'react';
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  Elements,
  ElementsConsumer,
  useElements,
} from '@stripe/react-stripe-js';
import request from 'gac/src/services/request';
import { loadStripe } from '@stripe/stripe-js/pure';

import { Alert, Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { useRouter } from 'next/navigation';
import { clearCart } from '@/services/booking/booking';
import GButton from 'gac/src/components/elements/GButton/GButton';

const useOptions = () => useMemo(
  () => ({
    style: {
      base: {
        color: '#fff',
        fontSize: '16px',
        letterSpacing: '0.025em',
        borderBottom: 'solid 1px #ccc',
        fontFamily: 'Inter, monospace',
        '::placeholder': {
          color: '#585a5c',
        },
      },
      invalid: {
        color: '#ff2065',
      },
    },
    showIcon: true,
  }),
  [],
);

const SplitForm = ({
  stripe,
  onSuccess,
  paymentCurrency,
  id, booking,
}: any) => {
  const elements = useElements();
  const options = useOptions();
  const [loading, setLoading] = useState(false);
  const [canPay, setCanPay] = useState(true);
  const [statusText, setStatusText] = useState('Pay Now');
  const [brand, setBrand] = useState('');
  const [currency, setCurrency] = useState('usd');
  const [payableAmount, setPayableAmount] = useState<number>(0);
  const [description, setDescription] = useState('');
  const router = useRouter();
  const [errors, setErrors] = useState(null);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setLoading(true);
    setErrors(null);

    try {
      setStatusText('Creating the Payment...');
      const paymentMethodReq = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardNumberElement),
      });

      if (paymentMethodReq.error) {
        setStatusText('Pay Now');
        return;
      }

      setStatusText('Sending the Payment...');
      const data = await request({
        method: 'POST',
        path: `bookings/${id}/stripe-payment`,
        data: {
          currency,
          description,
          amount: payableAmount,
        },
        requestType: 'json',
      }).then((res) => res.data.data.data);

      setStatusText('Conforming the Payment...');
      const confirmation = await stripe.confirmCardPayment(data?.client_secret, {
        payment_method: paymentMethodReq.paymentMethod.id,
      });

      if (confirmation.error) {
        throw new Error(confirmation.error.message);
      }

      if (confirmation?.paymentIntent?.status === 'succeeded') {
        setStatusText('Verifying the Payment...');
        await request({
          method: 'POST',
          path: `/bookings/${id}/checkout`,
        });
        // eslint-disable-next-line no-console
        setStatusText('Paid');

        if (onSuccess) {
          onSuccess(confirmation?.paymentIntent);
        }
        router.push('/payment-status');
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      setStatusText('Pay Now');
      setErrors(err.message);
    } finally {
      setLoading(false);
      clearCart();
    }
  };

  const handleCard = (e) => {
    setBrand(e.brand);
  };

  useEffect(() => {
    console.log(booking);
    if (paymentCurrency) {
      setCurrency(paymentCurrency);
    }
  }, [paymentCurrency]);

  useEffect(() => {
    setPayableAmount(+booking.billing.grandTotal - +booking.billing.totalPaid);
  }, [booking.billing.grandTotal, booking.billing.totalPaid]);

  return (
        <>
            <form onSubmit={handleSubmit}>
                <Grid container spacing={10}>
                    <Grid md={12} xs={12} item>
                        <label>
                            <CsTypography style={{ marginBottom: '10px' }} color={'white.main'} component={'div'}>Card
                                number</CsTypography>
                            <CardNumberElement options={options} onChange={handleCard}/>
                        </label>
                    </Grid>
                    <Grid md={6} xs={12} item>
                        <label>
                            <CsTypography style={{ marginBottom: '10px' }} color={'white.main'} component={'div'}>Expiration
                                date</CsTypography>
                            <CardExpiryElement options={options}/>
                        </label>
                    </Grid>
                    <Grid md={6} xs={12} item>
                        <label>
                            <CsTypography style={{ marginBottom: '10px' }} color={'white.main'}
                                          component={'div'}>CVC</CsTypography>
                            <CardCvcElement options={options}/>
                        </label>
                    </Grid>
                    <Grid md={6} item>
                        <label>
                            <CsTypography style={{ marginBottom: '10px' }} color={'white.main'} component={'div'}>Amount</CsTypography>
                        </label>
                    </Grid>
                    <Grid md={6} item>
                        <label>
                            <CsTypography style={{ marginBottom: '10px' }} color={'white.main'}
                                          component={'div'}>{payableAmount}</CsTypography>
                        </label>
                    </Grid>
                    <Grid md={12} item>
                    </Grid>

                </Grid>

                {!canPay && brand !== 'unknown'
                    && (
                        <Box
                            mb={2}
                            p={2}
                            style={{
                              backgroundColor: '#9e2146',
                              color: '#fff',
                            }}
                        >
                            {`${brand?.charAt(0)
                              .toUpperCase() + brand.slice(1)} is not supported!`}
                        </Box>
                    )}

                <Box/>
                {errors ? <Alert color={'error'} sx={{ mb: 2 }}>{errors}</Alert> : null}
                <GButton
                    fullWidth
                    color="primary"
                    variant="contained"
                    type="submit"
                    disabled={!stripe || loading || !canPay}
                >
                    <CsTypography>{statusText}</CsTypography>
                </GButton>
            </form>
        </>
  );
};

const InjectedCheckoutForm = ({
  onSuccess,
  bookingId,
  booking,
}: any) => (
    <ElementsConsumer>
        {({
          elements,
          stripe,
        }: any) => (
            <SplitForm elements={elements} stripe={stripe} onSuccess={onSuccess} id={bookingId} booking={booking}/>
        )}
    </ElementsConsumer>
);
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY as string);

const Element = ({
  onSuccess,
  bookingId,
  booking,
}: any) => (
    <Elements stripe={stripePromise}>
        <InjectedCheckoutForm onSuccess={onSuccess} bookingId={bookingId} booking={booking}/>
    </Elements>
);

export default Element;

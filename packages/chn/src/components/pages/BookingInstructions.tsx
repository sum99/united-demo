import DialogTitle from '@mui/material/DialogTitle';
import * as React from 'react';
import { forwardRef, useImperativeHandle, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import CsTypographyMui, { CsTypographyProps } from 'gac/src/components/elements/CsTypography/CsTypography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion as AccordionMui,
  AccordionDetails,
  AccordionSummary as AccordionSummaryMui,
  Box,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import DialogActions from '@mui/material/DialogActions';
import GButton from 'gac/src/components/elements/GButton/GButton';

const CsTypography = (props: CsTypographyProps) => <CsTypographyMui component={'p'} {...props}
                                                                    style={{ margin: '0 0 20px' }}/>;

const Accordion = styled(AccordionMui)(({ theme }: { theme: Theme }) => ({
  backgroundColor: 'rgba(232,232,232,0.44)',
}));

const AccordionSummary = styled(AccordionSummaryMui)(({ theme }: { theme: Theme }) => ({}));

function BookingInstructions({ handleClose }: any, ref: React.Ref<unknown> | undefined) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [checked, setChecked] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(null);

  const handleChecked = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  useImperativeHandle(ref, () => ({
    handleOpen(confirmData: any): any {
      setOpen(true);
      setData(confirmData);
      return confirmData;
    },
  }));
  const handleCloseDialog = (type) => {
    setLoading(true);
    handleClose(type, data)
      .then(() => {
        setOpen(false);
      })
      .catch((error) => {
        setErrors(error?.data?.message?.fields ?? error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return <Dialog
        maxWidth="md"
        open={open}
        onClose={(event, reason) => {
          if (reason !== 'backdropClick' && reason !== 'escapeKeyDown') {
            handleCloseDialog('close');
          }
        }}
    >
        <DialogTitle><CsTypographyMui>Booking Instructions</CsTypographyMui></DialogTitle>
        <DialogContent dividers>

            <div className="payment-statement">
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                        <CsTypographyMui>Expedited Arrival</CsTypographyMui>
                    </AccordionSummary>
                    <AccordionDetails>
                        <CsTypographyMui>
                            <b><CsTypographyMui>International arrivals into USA Airports:</CsTypographyMui></b>
                            <CsTypographyMui>If you are arriving from an international destination,
                                due to Airport regulations we are unable to meet you at the head of the airbridge. The
                                meeting point for
                                these services will therefore be at the arrival&apos;s hall outside of
                                customs/immigration.</CsTypographyMui>
                        </CsTypographyMui>

                        <CsTypography>Our Greeter will be waiting at the end of the Air Bridge with a name sign, as the
                            Passengers
                            disembark the plane.</CsTypography>

                        <CsTypography>Upon meeting the Passengers, our Greeter will assist them to the
                            Immigration &amp; Customs
                            counters and will help Expedite all passengers through the process including Passport
                            Control and Security
                            Checkpoints.</CsTypography>

                        <CsTypography>Once all the security procedures are completed our Greeter will assist the
                            Passengers through
                            the Baggage Reclaim Hall* and on through the Arrivals Hall.</CsTypography>

                        <CsTypography>Our Greeter will liaise with the Driver prior to your arrival and arrange a
                            meeting point
                            ensuring a smooth handover and completion of service.</CsTypography>

                        <CsTypography>*baggage porters can be added to your service for an additional cost (depending on
                            number of
                            bags)</CsTypography>

                        <CsTypography>*In the event a baggage porter is requested on the day of service, we will
                            endeavour to
                            provide this subject to availability. By providing this service you agree to pay the
                            additional charge
                            upon receipt of invoice.</CsTypography>

                        <CsTypography>Due to the nature of airport operations, flights may be subject to last minute
                            gate changes,
                            so if you cannot see your Meet &amp; Assist agent then please call the reservations center
                            (US:
                            +1-866-662-4952 / UK: +44-8000-124-007 / IN: +91-000-800-919-0604). It is the responsibility
                            of the
                            arriving passenger to make sure they meet the agent at the top of the jet bridge before
                            commencing on
                            their onward journey.</CsTypography>

                        <CsTypography>If the passenger continues with their journey without approaching the waiting
                            agent(s) or
                            contacting the reservations center then it will be considered as &quot;no show&quot; and may
                            result in your
                            booking being canceled at full charge.</CsTypography>

                        <CsTypography>A contact number must be provided as part of the booking process. Global Airport
                            Concierge
                            Upgrade cannot take responsibility for services which cannot be fulfilled due to not being
                            able to contact
                            the passenger.</CsTypography>
                    </AccordionDetails>
                </Accordion>

                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon/>} aria-controls="panelExpeditedDeparture">
                        <CsTypographyMui>Expedited Departure:</CsTypographyMui>
                    </AccordionSummary>
                    <AccordionDetails>
                        <CsTypography>Our Greeter will begin by contacting the Driver prior to your arrival in order to
                            arrange a
                            meeting point at the curbside of the Airport.</CsTypography>

                        <CsTypography>The Greeter will then assist the Passengers through Passenger and Luggage*
                            Check-In where they
                            will then be taken through to the entrance of the Immigration &amp; Customs.</CsTypography>

                        <CsTypography>Here the Passengers will be expedited through as quickly as possible with our
                            Greeter.</CsTypography>

                        <CsTypography>Once the Agent has assisted the Passengers through all security formalities they
                            will take the
                            Passengers to their Departure Gate where our Agent will depart.</CsTypography>

                        <CsTypography>*baggage porters can be added to your service for an additional cost (depending on
                            number of
                            bags)</CsTypography>

                        <CsTypography>*In the event a baggage porter is requested on the day of service, we will
                            endeavour to
                            provide this subject to availability. By providing this service you agree to pay the
                            additional charge
                            upon receipt of invoice.</CsTypography>

                        <CsTypography>Due to the nature of airport operations, flights may be subject to last minute
                            gate changes,
                            so if you cannot see your Meet &amp; Assist agent then please call the reservations center
                            (US:
                            +1-866-662-4952 / UK: +44-8000-124-007 / IN: +91-000-800-919-0604). It is the responsibility
                            of the
                            arriving passenger to make sure they meet the agent at the top of the jet bridge before
                            commencing on
                            their onward journey.</CsTypography>

                        <CsTypography>If the passenger continues with their journey without approaching the waiting
                            agent(s) or
                            contacting the reservations center then it will be considered as &quot;no show&quot; and may
                            result in your
                            booking being canceled at full charge.</CsTypography>

                        <CsTypography>A contact number must be provided as part of the booking process. Global Airport
                            Concierge
                            Upgrade cannot take responsibility for services which cannot be fulfilled due to not being
                            able to contact
                            the passenger.</CsTypography>
                    </AccordionDetails>
                </Accordion>

                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon/>} aria-controls="panelArrivalMeetAssistAirside">
                        <CsTypographyMui>Arrival Meet &amp; Assist (Airside):</CsTypographyMui>
                    </AccordionSummary>
                    <AccordionDetails>
                        <CsTypography>
                            <b><CsTypographyMui>International arrivals into USA Airports:</CsTypographyMui></b>
                            <CsTypographyMui>If you are arriving from an international destination,
                                due to Airport regulations we are unable to meet you at the head of the airbridge. The
                                meeting point for
                                these services will therefore be at the arrival's hall outside of
                                customs/immigration.</CsTypographyMui>
                        </CsTypography>

                        <CsTypography>Our Greeter will be waiting at the end of the Air Bridge with a name sign, as the
                            Passengers
                            disembark the plane.</CsTypography>

                        <CsTypography>Upon meeting the Passengers our Greeter will assist them to the
                            Immigration &amp; Customs
                            counters and will assist all passengers through the process including Passport Control and
                            Security
                            Checkpoints. Unfortunately, we cannot expedite this process.</CsTypography>

                        <CsTypography>Once all the security procedures are completed our Greeter will assist the
                            Passengers through
                            the Baggage Reclaim Hall* and on through to the Arrivals Hall.</CsTypography>

                        <CsTypography>Our Greeter we liaise with the Driver prior to your arrival and arrange a meeting
                            point
                            ensuring a smooth handover and completion of service.</CsTypography>

                        <CsTypography>*baggage porters can be added to your service for an additional cost (depending on
                            number of
                            bags)</CsTypography>

                        <CsTypography>*In the event a baggage porter is requested on the day of service, we will
                            endeavour to
                            provide this subject to availability. By providing this service you agree to pay the
                            additional charge
                            upon receipt of invoice.</CsTypography>

                        <CsTypography>Due to the nature of airport operations, flights may be subject to last minute
                            gate changes,
                            so if you cannot see your Meet &amp; Assist agent then please call the reservations center
                            (US:
                            +1-866-662-4952 / UK: +44-8000-124-007 / IN: +91-000-800-919-0604). It is the responsibility
                            of the
                            arriving passenger to make sure they meet the agent at the top of the jet bridge before
                            commencing on
                            their onward journey.</CsTypography>

                        <CsTypography>If the passenger continues with their journey without approaching the waiting
                            agent(s) or
                            contacting the reservations center then it will be considered as &quot;no show&quot; and may
                            result in your
                            booking being canceled at full charge.</CsTypography>

                        <CsTypography>A contact number must be provided as part of the booking process. Global Airport
                            Concierge
                            Upgrade cannot take responsibility for services which cannot be fulfilled due to not being
                            able to contact
                            the passenger.
                        </CsTypography>
                    </AccordionDetails>
                </Accordion>

                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon/>} aria-controls="panelDepartureMeetAssistAirside">
                        <CsTypographyMui>Departure Meet &amp; Assist (Airside):</CsTypographyMui>
                    </AccordionSummary>
                    <AccordionDetails>
                        <CsTypography>Our Greeter will begin by contacting the Driver prior to your arrival in order to
                            arrange a
                            meeting point at the curb side of the Airport.</CsTypography>

                        <CsTypography>The Greeter will then assist the Passengers through Passenger and Luggage Check-In
                            where they
                            will then be taken through to the entrance of the Immigration &amp; Customs.</CsTypography>

                        <CsTypography>Here the Passengers will be assisted through as quickly as possible with our
                            Greeter.</CsTypography>

                        <CsTypography>Once the Greeter has assisted the Passengers through all security formalities they
                            will take
                            the Passengers to their Departure Gate where our Agent will depart. Unfortunately, we cannot
                            expedite this
                            process.</CsTypography>

                        <CsTypography>*baggage porters can be added to your service for an additional cost (depending on
                            number of
                            bags)</CsTypography>

                        <CsTypography>*In the event a baggage porter is requested on the day of service, we will
                            endeavour to
                            provide this subject to availability. By providing this service you agree to pay the
                            additional charge
                            upon receipt of invoice.</CsTypography>

                        <CsTypography>Due to the nature of airport operations, flights may be subject to last minute
                            gate changes,
                            so if you cannot see your Meet &amp; Assist agent then please call the reservations center
                            (US:
                            +1-866-662-4952 / UK: +44-8000-124-007 / IN: +91-000-800-919-0604). It is the responsibility
                            of the
                            arriving passenger to make sure they meet the agent at the top of the jet bridge before
                            commencing on
                            their onward journey.</CsTypography>

                        <CsTypography>If the passenger continues with their journey without approaching the waiting
                            agent(s) or
                            contacting the reservations center then it will be considered as &quot;no show&quot; and may
                            result in your
                            booking being canceled at full charge.</CsTypography>

                        <CsTypography>A contact number must be provided as part of the booking process. Global Airport
                            Concierge
                            Upgrade cannot take responsibility for services which cannot be fulfilled due to not being
                            able to contact
                            the passenger.</CsTypography>
                    </AccordionDetails>
                </Accordion>

                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon/>} aria-controls="panelArrivalMeetAssistLandside">
                        <CsTypographyMui>Arrival Meet &amp; Assist (Landside):</CsTypographyMui>
                    </AccordionSummary>
                    <AccordionDetails>
                        <CsTypography>Our Greeter will begin by contacting the Driver prior to your arrival in order to
                            arrange a
                            meeting point at the curb side of the Airport.</CsTypography>

                        <CsTypography>The Greeter will then assist the Passengers through Passenger and Luggage Check-In
                            where they
                            will then be taken through to the entrance of the Immigration &amp; Customs.</CsTypography>

                        <CsTypography>Here the Passengers will be assisted through as quickly as possible with our
                            Greeter.</CsTypography>

                        <CsTypography>Once the Greeter has assisted the Passengers through all security formalities they
                            will take
                            the Passengers to their Departure Gate where our Agent will depart. Unfortunately, we cannot
                            expedite this
                            process.</CsTypography>

                        <CsTypography>*baggage porters can be added to your service for an additional cost (depending on
                            number of
                            bags)</CsTypography>

                        <CsTypography>*In the event a baggage porter is requested on the day of service, we will
                            endeavour to
                            provide this subject to availability. By providing this service you agree to pay the
                            additional charge
                            upon receipt of invoice.</CsTypography>

                        <CsTypography>Due to the nature of airport operations, flights may be subject to last minute
                            gate changes,
                            so if you cannot see your Meet &amp; Assist agent then please call the reservations center
                            (US:
                            +1-866-662-4952 / UK: +44-8000-124-007 / IN: +91-000-800-919-0604). It is the responsibility
                            of the
                            arriving passenger to make sure they meet the agent at the top of the jet bridge before
                            commencing on
                            their onward journey.</CsTypography>

                        <CsTypography>If the passenger continues with their journey without approaching the waiting
                            agent(s) or
                            contacting the reservations center then it will be considered as &quot;no show&quot; and may
                            result in your
                            booking being canceled at full charge.</CsTypography>

                        <CsTypography>A contact number must be provided as part of the booking process. Global Airport
                            Concierge
                            Upgrade cannot take responsibility for services which cannot be fulfilled due to not being
                            able to contact
                            the passenger.</CsTypography>
                    </AccordionDetails>
                </Accordion>

                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon/>} aria-controls="panelDepartureMeetAssistLandside">
                        <CsTypographyMui>Departure Meet &amp; Assist (Landside):</CsTypographyMui>
                    </AccordionSummary>
                    <AccordionDetails>
                        <CsTypography>Our Greeter will monitor flight Departure time and will begin by contacting the
                            Driver prior
                            to your arrival in order to arrange a meeting point at the curb side of the
                            Airport.</CsTypography>

                        <CsTypography>The Greeter will then assist the Passengers through Passenger and Luggage*
                            Check-In where they
                            will then be taken through to the entrance of the Immigration &amp; Customs. Unfortunately,
                            we cannot
                            assist any further from this point.</CsTypography>

                        <CsTypography>*baggage porters can be added to your service for an additional cost (depending on
                            number of
                            bags)</CsTypography>

                        <CsTypography>*In the event a baggage porter is requested on the day of service, we will
                            endeavour to
                            provide this subject to availability. By providing this service you agree to pay the
                            additional charge
                            upon receipt of invoice.</CsTypography>

                        <CsTypography>Due to the nature of airport operations, flights may be subject to last minute
                            gate changes,
                            so if you cannot see your Meet &amp; Assist agent then please call the reservations center
                            (US:
                            +1-866-662-4952 / UK: +44-8000-124-007 / IN: +91-000-800-919-0604). It is the responsibility
                            of the
                            arriving passenger to make sure they meet the agent at the top of the jet bridge before
                            commencing on
                            their onward journey.</CsTypography>

                        <CsTypography>If the passenger continues with their journey without approaching the waiting
                            agent(s) or
                            contacting the reservations center then it will be considered as &quot;no show&quot; and may
                            result in your
                            booking being canceled at full charge.</CsTypography>

                        <CsTypography>A contact number must be provided as part of the booking process. Global Airport
                            Concierge
                            Upgrade cannot take responsibility for services which cannot be fulfilled due to not being
                            able to contact
                            the passenger.</CsTypography>
                    </AccordionDetails>
                </Accordion>

                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon/>} aria-controls="panelTransitService">
                        <CsTypographyMui>Connection Service:</CsTypographyMui>
                    </AccordionSummary>
                    <AccordionDetails>
                        <CsTypography>Our Greeter will be waiting at the end of the Air Bridge with a name sign, as the
                            Passengers
                            disembark the plane.</CsTypography>

                        <CsTypography>Upon meeting the Passengers our Greeter will assist them to the
                            Immigration &amp; Customs
                            counters and will help assist all passengers through the process including Passport Control
                            and Security
                            Checkpoints.</CsTypography>

                        <CsTypography>If Limo Transfers are required between terminals, this can be provided at an extra
                            cost</CsTypography>

                        <CsTypography>Once the Greeter has assisted the Passengers through all formalities they will
                            take the
                            Passengers to their Departure Gate where our Agent will depart.</CsTypography>
                        <CsTypography>*baggage porters can be added to your service for an additional cost (depending on
                            number of
                            bags)</CsTypography>

                        <CsTypography>*In the event a baggage porter is requested on the day of service, we will
                            endeavour to
                            provide this subject to availability. By providing this service you agree to pay the
                            additional charge
                            upon receipt of invoice.</CsTypography>

                        <CsTypography>Due to the nature of airport operations, flights may be subject to last minute
                            gate changes,
                            so if you cannot see your Meet &amp; Assist agent then please call the reservations center
                            (US:
                            +1-866-662-4952 / UK: +44-8000-124-007 / IN: +91-000-800-919-0604). It is the responsibility
                            of the
                            arriving passenger to make sure they meet the agent at the top of the jet bridge before
                            commencing on
                            their onward journey.</CsTypography>

                        <CsTypography>If the passenger continues with their journey without approaching the waiting
                            agent(s) or
                            contacting the reservations center then it will be considered as &quot;no show&quot; and may
                            result in your
                            booking being canceled at full charge.</CsTypography>

                        <CsTypography>A contact number must be provided as part of the booking process. Global Airport
                            Concierge
                            Upgrade cannot take responsibility for services which cannot be fulfilled due to not being
                            able to contact
                            the passenger.</CsTypography>
                    </AccordionDetails>
                </Accordion>
            </div>

            <Box mt={10}>
                <CsTypography size={'extraSmall'}>
                    <CsTypographyMui> Please tick the box below to confirm that you have read and agreed to comply with
                        the</CsTypographyMui> <a
                    href="https://www.globalairportconcierge.com/terms-conditions" target={'_blank'}> <CsTypographyMui>Terms
                    and Conditions</CsTypographyMui></a>
                    <CsTypographyMui>of Global Airport Concierge.</CsTypographyMui>
                </CsTypography>
                <FormControlLabel
                    control={<Checkbox checked={checked} onChange={handleChecked}/>}
                    label={<CsTypography size={'extraSmall'} component={'span'}>I can confirm I have read and accepted
                        the Terms
                        and Conditions </CsTypography>}/>
            </Box>
        </DialogContent>
        <DialogActions>
            <GButton autoFocus onClick={() => handleCloseDialog('cancel')} size={'medium'} variant={'text'}>
                <CsTypographyMui fontSize={'medium'}>Cancel</CsTypographyMui>
            </GButton>
            <GButton onClick={() => handleCloseDialog('agree')} size={'medium'} disabled={!checked} loading={loading}>
                <CsTypographyMui color={'white.main'} fontSize={'medium'}>Agree and Proceed to Payment</CsTypographyMui>
            </GButton>
        </DialogActions>
    </Dialog>;
}

export default forwardRef(BookingInstructions);

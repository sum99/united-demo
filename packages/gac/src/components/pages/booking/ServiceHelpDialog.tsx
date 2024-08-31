import * as React from 'react';
import { forwardRef, useImperativeHandle, useState } from 'react';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Dialog from '@mui/material/Dialog';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsTypography from '@/components/elements/CsTypography/CsTypography';

const MeetAndAssist = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Providing a Hassle-Free Experience</CsTypography>
        <p>
            We’ll be there for you the moment you arrive, to make your airport experience safe, smooth, and hassle-free.
        </p>
        <p>
            Your Licensed Airport Greeter will meet guests at their dedicated meeting point to assist with airport
            formalities, baggage, and expedited security clearance, and then escorts them to their airport lounge,
            departure
            gate, or transportation pick-up point, as applicable.
        </p>
        <p>
            Service inclusion varies by locations and package types. Please refer to the service descriptions at the
            time of
            booking for details. Where applicable, airport lounge access, electric buggy service, and/or porter service
            can
            be arranged at an additional fee.
        </p>
    </div>
);
const PorterService = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Let Us Help with the Luggage</CsTypography>
        <p>
            Our friendly porters at the airport will assist with luggage collection from the luggage belt, load them
            onto
            the cart, and transfer to the arrival/kerbside or designated transportation pick-up point.
        </p>
        <p>
            Service inclusion varies by locations and package types. Please refer to the service descriptions at the
            time of
            booking for details.
        </p>
    </div>
);

const LoungeAccess = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Why Book a Lounge?</CsTypography>
        <p>
            Start the holiday before take-off in one of the airport’s exclusive airport lounges, providing an inviting
            oasis
            for travellers with countless benefits.
        </p>
        <CsTypography size={'regular'} weight={'400'}>Convenience & Comfortable Setting</CsTypography>
        <p>
            Settle into plush seating, relaxing recliners, and dedicated areas available for your utmost comfort.
            Indulge in
            a selection of international cuisines and a variety of hot and cold beverages.
        </p>
        <CsTypography size={'regular'} weight={'400'}>High-Speed Connectivity</CsTypography>
        <p>
            Whether you’re looking to catch up on work, or just browse the internet, complimentary high-speed WiFi is
            available to help pass the time.
        </p>
    </div>
);
const BaggageProtection = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>GAC Luggage Protection </CsTypography>
        <p>
            Every year, airlines misplace over 25 million bags. Of these, around 1.3 million are never found again.
            Others
            are damaged or delayed… That’s roughly one bag on every average flight!
        </p>
        <p>
            We don’t want this to happen to your client! GAC Luggage Protection is a complete solution designed to
            reduce
            the incidence of delayed and lost luggage for travellers, globally.
        </p>
        <CsTypography size={'regular'} weight={'400'}>How It Works</CsTypography>
        <p>
            Once they have purchased the service, we will email a link to download their personal VIP Smart ID luggage
            tag
            before they travel. They simply print it, attach it to their bag, and check-in as normal. Or, ask our agent
            to
            do it for them and place it on their bags.
        </p>
        <p>
            GAC will assist in tracking mishandled checked-in baggage after landing by using our unique access to global
            baggage management systems.
        </p>
        <p>
            If your bag doesn’t arrive at the client’s destination airport within 100 hours of their flight landing and
            reporting it, they will be eligible for a Baggage Delay Warranty for the protection amount of $1000
            guaranteed—
            no questions asked.
        </p>
    </div>
);

const CarTransfer = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Car Transfer</CsTypography>
        <p>
            We can arrange both inter-terminal transfers as well as private transportation to and from city centres with
            our wide-ranging choice of executive cars.
        </p>
    </div>
);
const AirportByInvitation = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Airport by Invitation</CsTypography>
        <p>
            Our Airport by Invitation (ABI) is our most exclusive, premium service offered at over 100 airports
            worldwide. The ABI service caters to VIP travelers on commercial flights by providing exclusive access to
            private terminals, ensuring travelers avoid the chaos of the commercial terminals. With media discretion
            guaranteed, this is the only way to ensure complete privacy prior to your flight.
        </p>
    </div>
);
const ElectricBuggy = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Electric Buggy</CsTypography>
        <p>
            Introducing our Electric Buggy Service by Global Airport Concierge, offering a convenient and comfortable
            way to navigate airports. Our electric buggies provide effortless mobility, allowing you to cover longer
            distances without walking. With professional drivers guiding you to your gate or desired location,
            personalized assistance is guaranteed. Wheelchair and stroller-friendly, our buggies ensure accessibility
            for all passengers. Please note that the Electric Buggy Service is subject to availability. We recommend
            pre-booking through our online platform or customer service team. Experience a stress-free airport journey
            with Global Airport Concierge's Electric Buggy Service.
        </p>
    </div>
);

function ServiceHelpDialog({ children, handleClose }: any, ref: React.Ref<unknown> | undefined) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState(null);

  const getTheDescription = (service: any) => {
    switch (service?.service?.serviceName) {
      case 'United Signature Service':
      case 'Meet & Assist':
        return <MeetAndAssist/>;
      case 'Porter Service':
        return <PorterService/>;
      case 'Lounge Access':
        return <LoungeAccess/>;
      case 'Baggage Protection':
        return <BaggageProtection/>;
      case 'Car Transfer':
        return <CarTransfer/>;
      case 'Airport By Invitation':
        return <AirportByInvitation/>;
      case 'Electric Buggy':
        return <ElectricBuggy/>;
      default:
        setService(null);
        return <> </>;
    }
  };

  useImperativeHandle(ref, () => ({
    handleOpen(item: any): any {
      setOpen(true);
      setService(item);
      return item;
    },
  }));

  const handleCloseDialog = () => {
    setOpen(false);
  };

  if (!service?.serviceId) {
    return null;
  }

  return (
        <>
            <Dialog
                maxWidth="xs"
                open={open}
                onClose={() => handleCloseDialog('close')}
            >
                <DialogContent dividers>
                    {getTheDescription(service)}
                </DialogContent>
                <DialogActions>
                    <GButton onClick={() => handleCloseDialog('ok')} size={'medium'}>Ok</GButton>
                </DialogActions>
            </Dialog>
        </>
  );
}

export default forwardRef(ServiceHelpDialog);

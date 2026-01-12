import * as React from 'react';
import { forwardRef, useImperativeHandle, useState } from 'react';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Dialog from '@mui/material/Dialog';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsTypography from '@/components/elements/CsTypography/CsTypography'; 
import { translate } from '@/lib/i18n';

const MeetAndAssist = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Providing a Hassle-Free Experience</CsTypography>
        <p>{translate("meet_and_assist.intro")}</p>

        <p>{translate("meet_and_assist.description_1")}</p>

        <p>{translate("meet_and_assist.description_2")}</p>
    </div>
);
const UnitedSignatureService = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Providing a Hassle-Free Experience</CsTypography>
 
        <p>{translate("signature_service.description")}</p>

        
    </div>
);

const PorterService = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Let Us Help with the Luggage</CsTypography>
        <p>{translate("porter_service.description_1")}</p>

    <p>{translate("porter_service.description_2")}</p>
    </div>
);

const LoungeAccess = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Why Book a Lounge?</CsTypography>
        <p>{translate("lounge_access.description_1")}</p>
        <CsTypography size={'regular'} weight={'400'}>Convenience & Comfortable Setting</CsTypography>
        <p>{translate("lounge_access.description_2")}</p>
        <CsTypography size={'regular'} weight={'400'}>High-Speed Connectivity</CsTypography>
        <p>{translate("lounge_access.description_3")}</p>
    </div>
);
const BaggageProtection = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>GAC Luggage Protection </CsTypography>
        <p>{translate("baggage_protection.description_1")}</p>
        <p>{translate("baggage_protection.description_2")}</p>
        <CsTypography size={'regular'} weight={'400'}>How It Works</CsTypography>
        <p>{translate("baggage_protection.description_3")}</p>
        <p>{translate("baggage_protection.description_4")}</p>
        <p>{translate("baggage_protection.description_5")}</p>
      
        
    </div>
);

const CarTransfer = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Car Transfer</CsTypography>
        <p>{translate("car_transfer.description")}</p>
    </div>
);
const AirportByInvitation = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Airport by Invitation</CsTypography>
        <p>{translate("airport_by_invitation.description")}</p>
    </div>
);
const ElectricBuggy = () => (
    <div style={{
      padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif',
    }}>
        <CsTypography size={'regular'} weight={'400'}>Electric Buggy</CsTypography>
        <p>{translate("electric_buggy.description")}</p>
    </div>
);

function ServiceHelpDialog({ children, handleClose }: any, ref: React.Ref<unknown> | undefined) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState(null);

  const getTheDescription = (service: any) => {
    switch (service?.service?.serviceName) {
      case 'United Signature Service':
       return  <UnitedSignatureService/>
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
                    <GButton onClick={() => handleCloseDialog('ok')} size={'medium'}>{translate("OK")}</GButton>
                </DialogActions>
            </Dialog>
        </>
  );
}

export default forwardRef(ServiceHelpDialog);

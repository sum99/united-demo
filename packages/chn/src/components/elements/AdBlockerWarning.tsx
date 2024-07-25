import * as React from 'react';
import { AdBlockDetectedWrapper } from 'adblock-detect-react';
import { Box } from '@mui/material';
import { styled } from '@/theme/proxy/style';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';

const AdBlockBox = styled(Box)(() => ({
  position: 'fixed',
  zIndex: 1000,
  background: '#d32f2f',
  color: 'white',
  padding: '10px',
  width: '100%',
  textAlign: 'center',
}));

export default function AdBlockerWarning() {
  return (
        <AdBlockDetectedWrapper>
            <AdBlockBox>
                <CsTypography>It looks like you're using an ad blocker. Some of our functionality may not work
                    correctly. Please
                    consider disabling your ad blocker for the best experience on our site. Thank you!</CsTypography>
            </AdBlockBox>
            <Box sx={{ pt: '40px' }}/>
        </AdBlockDetectedWrapper>
  );
}

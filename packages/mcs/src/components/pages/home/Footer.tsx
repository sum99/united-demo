import React from 'react';
import {
  Box, Divider, Stack, useMediaQuery,
} from '@mui/material';
import Link from 'next/link';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import ScrollToTop from 'gac/src/components/elements/ScrollToTop';
import CsLink from '@/components/elements/CsLink/CsLink';
import { useTheme } from '@mui/material/styles';

const PaddedBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: '60px 10% 60px 10%',
  backgroundColor: '#000',
  py: 10,
  textAlign: 'center',
}));
export default function Footer() {
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));

  return <Box zIndex={100}>
      <ScrollToTop/>
        <PaddedBox >
            <Stack direction={matchDownMd ? 'column' : 'row'} spacing={10} divider={<Divider orientation="vertical" flexItem color={'grey'} />}>
                <CsLink href="/terms-conditions" style={{ color: '#ccc', textDecoration: 'none' }}>GAC Terms and Conditions</CsLink>
                <CsLink href="/privacy-policy" style={{ color: '#ccc', textDecoration: 'none' }}>GAC Privacy Policy</CsLink>
                <CsLink href="/forgot" style={{ color: '#ccc', textDecoration: 'none' }}> Reset Password</CsLink>
                <CsLink href="#" style={{ color: '#ccc', textDecoration: 'none' }}> Powered by Global Airport
                    Concierge</CsLink>
            </Stack>
        </PaddedBox>
    </Box>;
}

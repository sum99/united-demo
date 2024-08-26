import React from 'react';
import { Box, Stack } from '@mui/material';
import Link from 'next/link';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import ScrollToTop from 'gac/src/components/elements/ScrollToTop';

const PaddedBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: '60px 10% 60px 10%',
}));
export default function Footer(props) {
  return <Box zIndex={100}>
      <ScrollToTop/>
        <PaddedBox sx={{ backgroundColor: '#000', py: 10 }}>
            <Stack direction='row' spacing={10}>
                <Link href="#" style={{ color: '#ccc', textDecoration: 'none' }}>GAC Terms and Conditions</Link>
                <Link href="#" style={{ color: '#ccc', textDecoration: 'none' }}>GAC Privacy Policy</Link>
                <Link href="#" style={{ color: '#ccc', textDecoration: 'none' }}> Reset Password</Link>
                <Link href="#" style={{ color: '#ccc', textDecoration: 'none' }}> Powered by Global Airport
                    Concierge</Link>
            </Stack>
        </PaddedBox>
    </Box>;
}

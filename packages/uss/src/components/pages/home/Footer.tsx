import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Grid from '@mui/material/Grid';
import Link from 'next/link';
import CsLink from 'gac/src/components/elements/CsLink/CsLink';
import Image from 'next/image';
import ScrollToTop from 'gac/src/components/elements/ScrollToTop';

const PaddedBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: '60px 10% 60px 10%',
}));
export default function Footer() {
  return <Box position={'relative'}>
        <ScrollToTop/>
        <PaddedBox sx={{ backgroundColor: '#052244', py: 10 }}>
            <Grid container spacing={10}>
                <Grid item md={4} textAlign={'right'}>
                    <Link href={'/'} aria-label={'Home'}>
                        <Image src={'/long-logo.png'} alt={'logo'} height={144} width={358}/>
                    </Link>
                </Grid>
                <Grid item md={4}>
                    <CsTypography weight={'bold'} size={'regular'} color={'white.main'}>Information</CsTypography><br/>
                    <CsLink href={'/faqs'} sx={{ color: 'yellow' }}>
                        <CsTypography size={'small'}>FAQ</CsTypography>
                    </CsLink><br/>
                    <CsLink href={'/terms-conditions'} color={'yellow'}>
                        <CsTypography size={'small'}>Terms and conditions</CsTypography>
                    </CsLink><br/>
                    <CsLink href={'/privacy-policy'} color={'yellow'}>
                        <CsTypography size={'small'}>Privacy policy</CsTypography>
                    </CsLink>
                </Grid>
                <Grid item md={4}>
                    <CsTypography weight={'bold'} size={'regular'} color={'white.main'}>Contact
                        information </CsTypography>
                    <CsLink href={'mailto:united@globalairportconcierge.com'} color={'yellow'} sx={{ display: 'block' }}>
                        <CsTypography size={'small'}>united@globalairportconcierge.com</CsTypography>
                    </CsLink>
                    <CsLink href={'/contact-us'} color={'yellow'} sx={{ display: 'block' }}>
                        <CsTypography size={'small'}> Contact Us</CsTypography>
                    </CsLink>
                </Grid>
            </Grid>
        </PaddedBox>
        <Box p={5} textAlign={'center'} bgcolor={'white.main'}>
            <CsTypography>Copyright © 2024 United Airlines, Inc. All rights reserved</CsTypography>
        </Box>
    </Box>;
}

import { styled } from '@/theme/proxy/style';
import {
  AppBar, Box, Menu, MenuItem, Typography,
} from '@mui/material';
import { Theme } from '@mui/system';
import Toolbar from '@mui/material/Toolbar';
import React, { useEffect, useState } from 'react';
import TallLogo from '@/components/elements/Logos/TallLogo';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsLocalization from 'gac/src/components/elements/CsLocalization/CsLocalization';
import Link from 'next/link';
import AccountMenu from 'gac/src/components/elements/AppBar/AccountMenu';

const AppBarStyled = styled(AppBar)(({ theme }: { theme: Theme }) => ({
  boxShadow: 'none',
  padding: '20px 3% 20px 3%',
}));

export default function Header() {
  return <Box sx={{ flexGrow: 1, mb: 30 }}>
        <AppBarStyled position="relative" color={'black'}>
            <Toolbar sx={{ alignItems: 'flex-start' }}>
                <Link href={'/'} aria-label={'Home'}><TallLogo/></Link>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}></Typography>
                <GButton variant="text" color={'white'} href={'/'}>header.home</GButton>
                <GButton variant="text" color={'white'} href={'/services'}>header.services</GButton>
                <GButton variant="text" color={'white'} href={'/by-invitation'}>By Invitation</GButton>
                <GButton variant="text" color={'white'} href={'/faqs'}>FAQs</GButton>
                <GButton variant="text" color={'white'} href={'/register'} target={'_blank'}>Sign Up</GButton>
                <GButton variant="text" color={'white'} href={'/contact-us'}>header.contact_us</GButton>
                <CsLocalization/>
                <AccountMenu/>

            </Toolbar>
        </AppBarStyled>
    </Box>;
}

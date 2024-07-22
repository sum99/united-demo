import { styled } from '@/theme/proxy/style';
import {
  AppBar, Badge, Box, IconButton, Menu, MenuItem, Stack, Typography,
} from '@mui/material';
import { Theme } from '@mui/system';
import Toolbar from '@mui/material/Toolbar';
import Image from 'next/image';
import UserIcon from '@public/icons/user.svg';
import SearchIcon from '@public/icons/search.svg';
import CartIcon from '@public/icons/cart.svg';
import React, { useEffect, useState } from 'react';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsLocalization from 'gac/src/components/elements/CsLocalization/CsLocalization';
import Link from 'next/link';

const AppBarStyled = styled(AppBar)(({ theme }: { theme: Theme }) => ({
  boxShadow: 'none',
  padding: '20px 3% 20px 3%',
  backgroundColor: '#000',
}));

export default function Header() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const currentJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
    setCartCount(currentJourneys.length ?? 0);
  }, []);

  return <Box sx={{ flexGrow: 1 }}>
    <AppBarStyled position="relative" >
      <Toolbar sx={{ alignItems: 'flex-start' }}>
        <Link href={'/'} aria-label={'Home'}>
          <Image src={'/long-logo.png'} alt={'logo'} height={48} width={145} />
        </Link>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}></Typography>
        <GButton variant="text" color={'white'} href={'/'}>header.home</GButton>
        <GButton variant="text" color={'white'} href={'/services'}>header.services</GButton>
        <GButton variant="text" color={'white'} href={'/faqs'}>FAQs</GButton>
        <GButton variant="text" color={'white'} href={'/participating-airports'}>Participating airports</GButton>
        <GButton variant="text" color={'white'} href={'/register'} target={'_blank'}>Sign Up</GButton>
        <CsLocalization/>

        <Stack sx={{ marginLeft: '5%' }} direction="row">
          <IconButton sx={{ p: 1 }}>
            <Image src={UserIcon} alt={'user'}/>
          </IconButton>
          <IconButton sx={{ p: 1 }}>
            <Image src={SearchIcon} alt={'search'}/>
          </IconButton>
          <Badge badgeContent={cartCount} color="primary">
            <IconButton sx={{ p: 1 }} href={'/cart'}>
              <Image src={CartIcon} alt={'cart'}/>
            </IconButton>
          </Badge>
        </Stack>
      </Toolbar>
    </AppBarStyled>
  </Box>;
}

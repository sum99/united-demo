import { styled } from '@/theme/proxy/style';
import { AppBar, Box, Typography } from '@mui/material';
import { Theme } from '@mui/system';
import Toolbar from '@mui/material/Toolbar';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsLocalization from 'gac/src/components/elements/CsLocalization/CsLocalization';
import Link from 'next/link';
import AccountMenu from 'gac/src/components/elements/AppBar/AccountMenu';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import CsTypography from '@/components/elements/CsTypography/CsTypography';

const AppBarStyled = styled(AppBar)(({ theme }: { theme: Theme }) => ({
  boxShadow: 'none',
  padding: '20px 3% 20px 3%',
  backgroundColor: '#000',
}));

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    const currentJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
    setCartCount(currentJourneys.length ?? 0);
  }, []);

  return <Box sx={{ flexGrow: 1, mb: 40 }}>
        <AppBarStyled position="relative">
            <Toolbar sx={{ alignItems: 'flex-start' }}>
                <Link href={'/'} aria-label={'Home'}>
                    <Image src={'/long-logo.png'} alt={'logo'} height={60} width={150}/>
                </Link>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}></Typography>
                <Box sx={{ display: { xs: 'none', md: 'inherit' } }}>
                    <GButton variant="text" color={'white'} href={'/'}>header.home</GButton>
                    <GButton variant="text" color={'white'} href={'/services'}>header.services</GButton>
                    <GButton variant="text" color={'white'} href={'/faqs'}>FAQs</GButton>
                    <GButton variant="text" color={'white'} href={'/participating-airports'}>Participating
                        airports</GButton>
                    <GButton variant="text" color={'white'} href={'/register'} target={'_blank'}>Sign Up</GButton>
                </Box>

                <Box sx={{ display: { xs: 'inherit', md: 'none' } }}>

                    <IconButton
                        id="basic-button"
                        onClick={handleClick}
                    >
                        <MenuIcon color={'white'} fontSize={'large'}/>
                    </IconButton>
                    <Menu
                        id="basic-menu"
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                    >
                        <MenuItem onClick={handleClose} href={'/'}><CsTypography>header.home</CsTypography></MenuItem>
                        <MenuItem onClick={handleClose} href={'/services'}><CsTypography>header.services</CsTypography></MenuItem>
                        <MenuItem onClick={handleClose} href={'/faqs'}><CsTypography>FAQs</CsTypography></MenuItem>
                        <MenuItem onClick={handleClose} href={'/participating-airports'}
                                  target={'_blank'}><CsTypography>Participating
                            airports</CsTypography></MenuItem>
                        <MenuItem onClick={handleClose} href={'/register'} target={'_blank'}><CsTypography>Sign
                            Up</CsTypography></MenuItem>
                    </Menu>
                </Box>
                <CsLocalization/>

                <AccountMenu/>
            </Toolbar>
        </AppBarStyled>
    </Box>;
}

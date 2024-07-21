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
import TallLogo from '@/components/elements/Logos/TallLogo';
import GButton from '@/components/elements/GButton/GButton';
import CsLocalization from '@/components/elements/CsLocalization/CsLocalization';
import request from 'gac/src/services/request';
import Link from 'next/link';
import allService from 'gac/src/lib/services';

const AppBarStyled = styled(AppBar)(({ theme }: { theme: Theme }) => ({
  boxShadow: 'none',
  padding: '30px 3% 0 3%',
}));

export default function Header() {
  const [services, setServices] = useState<any>([]);
  const [cartCount, setCartCount] = useState(0);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const getServices = () => request({
    method: 'GET',
    path: 'services?limit=100',
  })
    .then((response) => {
      setServices(response.data.data);
    });

  useEffect(() => {
    setServices(allService());
  }, []);

  useEffect(() => {
    const currentJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
    setCartCount(currentJourneys.length ?? 0);
  }, []);

  return <Box sx={{ flexGrow: 1 }}>
    <AppBarStyled position="relative" color={'transparent'}>
      <Toolbar sx={{ alignItems: 'flex-start' }}>
        <Link href={'/'} aria-label={'Home'}><TallLogo width={'96px'}/></Link>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}></Typography>
        <GButton variant="text" color={'white'} href={'/'}>header.home</GButton>
        <GButton variant="text" color={'white'} href={'/about-us'}>header.about_us</GButton>
        <GButton variant="text" color={'white'} onClick={handleOpenUserMenu}>header.services</GButton>
        <Menu
          sx={{ mt: '45px' }}
          anchorEl={anchorElUser}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          keepMounted
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
        >
          {services.map((service, index) => (
            <MenuItem onClick={handleCloseUserMenu} key={index} sx={{ display: 'block' }}>
                <Link style={{ textDecoration: 'none', color: 'black', display: 'block' }} href={`/services/${service.title?.toLowerCase().replace(/ /g, '_')}`}>
                  {service.title}
                </Link>
            </MenuItem>
          ))}
        </Menu>
        <GButton variant="text" color={'white'} href={'https://globalairportconcierge.com/corporate/'} target={'_blank'}>header.corporate_signup</GButton>
        <GButton variant="text" color={'white'} href={'/contact-us'}>header.contact_us</GButton>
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

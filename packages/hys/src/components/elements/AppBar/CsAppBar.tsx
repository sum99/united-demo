import {
  AppBar, Box, Menu, MenuItem, Typography,
} from '@mui/material';
import Toolbar from '@mui/material/Toolbar';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import allService from 'gac/src/lib/services';
import AccountMenu from 'gac/src/components/elements/AppBar/AccountMenu';
import CsLocalization from 'gac/src/components/elements/CsLocalization/CsLocalization';
import GButton from 'gac/src/components/elements/GButton/GButton';
import TallLogo from '@/components/elements/Logos/TallLogo';
import { styled } from '@/theme/proxy/style';

const AppBarStyled = styled(AppBar)(() => ({
  boxShadow: 'none',
  padding: '30px 3% 0 3%',
}));

export default function Header() {
  const [services, setServices] = useState<any>([]);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  useEffect(() => {
    setServices(allService());
  }, []);

  return <Box sx={{ flexGrow: 1 }}>
        <AppBarStyled position="relative" color={'transparent'}>
            <Toolbar sx={{ alignItems: 'flex-start' }}>
                <Link href={'/'} aria-label={'Home'}><TallLogo sx={{ width: '250px' }} /></Link>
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
                            <Link style={{ textDecoration: 'none', color: 'black', display: 'block' }}
                                  href={`/services/${service.title?.toLowerCase().replace(/ /g, '_')}`}>
                                {service.title}
                            </Link>
                        </MenuItem>
                    ))}
                </Menu>
                <GButton variant="text" color={'white'} href={'/register'}
                         target={'_blank'}>header.corporate_signup</GButton>
                <GButton variant="text" color={'white'} href={'/contact-us'}>header.contact_us</GButton>
                <CsLocalization/>
                <AccountMenu/>
            </Toolbar>
        </AppBarStyled>
    </Box>;
}

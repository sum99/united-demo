import { styled } from '@/theme/proxy/style';
import {
  AppBar, Box, Menu, MenuItem, Typography,
} from '@mui/material';
import Toolbar from '@mui/material/Toolbar';
import React, { useEffect, useState } from 'react';
import TallLogo from '@/components/elements/Logos/TallLogo';
import GButton from 'gac/src/components/elements/GButton/GButton';
import CsLocalization from 'gac/src/components/elements/CsLocalization/CsLocalization';
import Link from 'next/link';
import { allServicesOrder as allService } from 'gac/src/lib/services';
import AccountMenu from 'gac/src/components/elements/AppBar/AccountMenu';
import CsLink from '@/components/elements/CsLink/CsLink';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CsTypography from '@/components/elements/CsTypography/CsTypography';

const AppBarStyled = styled(AppBar)(() => ({
  boxShadow: 'none',
  padding: '30px 3% 0 3%',
}));

export default function Header() {
  const [services, setServices] = useState<any>([]);
  const [anchorElService, setAnchorElService] = React.useState<null | HTMLElement>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOpenServiceMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElService(event.currentTarget);
  };

  const handleCloseServiceMenu = () => {
    setAnchorElService(null);
  };

  useEffect(() => {
    setServices(allService());
  }, []);

  return <Box sx={{ flexGrow: 1 }}>
        <AppBarStyled position="relative" color={'transparent'}>
            <Toolbar sx={{ alignItems: 'flex-start' }}>
                <Link href={'/'} aria-label={'Home'}><TallLogo width={'250px'} sx={{ width: { xs: '170px', md: '250px' } }}/></Link>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}></Typography>
                <Box sx={{ display: { xs: 'none', md: 'inherit' } }}>
                    <GButton variant="text" color={'white'} href={'/'}>header.home</GButton>
                    <GButton variant="text" color={'white'} href={'/about-us'}>header.about_us</GButton>
                    <GButton variant="text" color={'white'} onClick={handleOpenServiceMenu}>header.services</GButton>
                    <Menu
                        sx={{ mt: '45px' }}
                        anchorEl={anchorElService}
                        anchorOrigin={{
                          vertical: 'top',
                          horizontal: 'right',
                        }}
                        keepMounted
                        transformOrigin={{
                          vertical: 'top',
                          horizontal: 'right',
                        }}
                        open={Boolean(anchorElService)}
                        onClose={handleCloseServiceMenu}
                    >
                        {services.map((service, index) => (
                            <MenuItem
                                component={CsLink}
                                key={index}
                                sx={{ display: 'block' }}
                                target={service.url ? '_blank' : '_self'}
                                href={service.url ?? `/services/${service.title?.toLowerCase().replace(/ /g, '_')}`}>
                                {service.title}
                            </MenuItem>
                        ))}
                    </Menu>
                    <GButton variant="text" color={'white'} href={'/contact-us'}>header.contact_us</GButton>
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
                        <MenuItem onClick={handleClose} href={'/about-us'}><CsTypography>header.about_us</CsTypography></MenuItem>
                        <MenuItem onClick={handleOpenServiceMenu}><CsTypography>header.services</CsTypography></MenuItem>
                    </Menu>
                </Box>

                <CsLocalization/>
                <AccountMenu/>

            </Toolbar>
        </AppBarStyled>
    </Box>;
}

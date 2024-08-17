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
import allService from 'gac/src/lib/services';
import AccountMenu from 'gac/src/components/elements/AppBar/AccountMenu';
import CsLink from '@/components/elements/CsLink/CsLink';

const AppBarStyled = styled(AppBar)(({ theme }: { theme: Theme }) => ({
  boxShadow: 'none',
  padding: '30px 3% 0 3%',
}));

export default function Header() {
  const [services, setServices] = useState<any>([]);
  const [anchorElService, setAnchorElService] = React.useState<null | HTMLElement>(null);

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
                <Link href={'/'} aria-label={'Home'}><TallLogo width={'96px'}/></Link>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}></Typography>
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
                        <MenuItem onClick={handleCloseServiceMenu} key={index} sx={{ display: 'block' }}>
                            <CsLink style={{ textDecoration: 'none', color: 'black', display: 'block' }}
                                    target={service.url ? '_blank' : '_self'}
                                  href={service.url ?? `/services/${service.title?.toLowerCase().replace(/ /g, '_')}`}>
                                {service.title}
                            </CsLink>
                        </MenuItem>
                    ))}
                </Menu>
                <GButton variant="text" color={'white'} href={'/contact-us'}>header.contact_us</GButton>
                <CsLocalization/>
                <AccountMenu/>

            </Toolbar>
        </AppBarStyled>
    </Box>;
}

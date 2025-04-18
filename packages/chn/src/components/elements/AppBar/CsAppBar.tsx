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
import { allServicesOrder as allService } from 'gac/src/lib/services';
import AccountMenu from 'gac/src/components/elements/AppBar/AccountMenu';
import { translate } from '@/lib/i18n';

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




  const getServiceLabel = (name: string) =>{
    switch (name) {
      case 'Meet & Assist':
        return translate('meet_and_assist_s.title');
      case 'Porter Service':
        return translate('porter_service_s.title');
      case 'Lounge Access':
        return translate('lounge_access_s.title');
      case 'Car Transfer':
        return translate('car_transfer_s.title');
      case 'Fast Track':
        return translate('fast_track.title');
      case 'Baggage Protection':
        return translate('baggage_protection_s.title');
      case 'Baggage Wrap':
          return translate('baggage_wrap.title');
      case 'Meeting and Conference Rooms':
          return translate('meeting_and_conference_rooms.title');
      case 'Airport by Invitation':
          return translate('airport_by_invitation_s.title');
      case 'Tax Reclaim':
            return translate('tax_reclaim.title');
      case 'Electric Buggy':
            return translate('electric_buggy_s.title');
      case 'Baggage Delivery':
              return translate('baggage_delivery.title');
      case 'Shopper Service':
              return translate('shopper_service.title');
      case 'Hotel Bookings':
              return translate('hotel_bookings.title');
      case 'Special Requests':
          return translate('special_requests.title');
      case 'Travelzen Visa Services':
          return translate('travelzen_visa_services.title');
      case 'Airside Limo':
          return translate('airside_limo.title');
    
      default:
        return name;
    }
  }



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
                            <Link style={{ textDecoration: 'none', color: 'black', display: 'block' }}
                                  href={`/services/${service.title?.toLowerCase().replace(/ /g, '_')}`}>
                                {getServiceLabel(service.title)}
                            </Link>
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

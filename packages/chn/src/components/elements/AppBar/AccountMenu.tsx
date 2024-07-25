import {
  Badge, Box, Divider, IconButton, Menu, MenuItem, Stack,
} from '@mui/material';
import Link from 'next/link';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Image from 'next/image';
import UserIcon from '@public/icons/user.svg';
import CartIcon from '@public/icons/cart.svg';
import React, { useEffect, useState } from 'react';
import { useBooker } from 'gac/src/providers/auth/BookerProvider';
import { useRouter } from 'next/navigation';

export default function AccountMenu() {
  const [cartCount, setCartCount] = useState(0);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
  const {
    booker, loading, error, logout,
  } = useBooker();
  const router = useRouter();

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  useEffect(() => {
    const currentJourneys = JSON.parse(localStorage.getItem('journeys') ?? '[]');
    setCartCount(currentJourneys.length ?? 0);
  }, []);

  return <>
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
            <MenuItem sx={{ display: 'block' }}>
                <Link style={{ textDecoration: 'none', color: 'black', display: 'block' }} href={'/account/bookings'}>
                    <CsTypography>Bookings</CsTypography>
                </Link>
            </MenuItem>
            <MenuItem sx={{ display: 'block' }}>
                <Link style={{ textDecoration: 'none', color: 'black', display: 'block' }} href={'/account'}>
                    <CsTypography>Account</CsTypography>
                </Link>
            </MenuItem>
            <Divider/>
            <MenuItem sx={{ display: 'block' }} onClick={() => {
              handleCloseUserMenu();
              logout();
              router.push('/login');
            }}>
                <CsTypography>Logout</CsTypography>
            </MenuItem>
        </Menu>
        <Stack sx={{ marginLeft: '5%' }} direction="row">

            {booker && booker.loginUser
              ? <Box p={'13px'} onClick={handleOpenUserMenu} sx={{ cursor: 'pointer' }}>
                    <CsTypography size={'Smallish'}
                                  color={'white.main'}>{booker.forename} {booker.surname}</CsTypography>
                </Box>
              : <IconButton sx={{ p: 1 }}>
                    <Link href={'/login'}>
                        <Image src={UserIcon} alt={'user'}/>
                    </Link>
                </IconButton>}
            <Badge badgeContent={cartCount} color="primary">
                <IconButton sx={{ p: 1 }}>
                    <Link href={'/cart'}>
                        <Image src={CartIcon} alt={'cart'}/>
                    </Link>
                </IconButton>
            </Badge>
        </Stack>

    </>;
}

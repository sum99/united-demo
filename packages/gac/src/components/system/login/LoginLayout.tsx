'use client';

import React, { useEffect, useState } from 'react';
import Grid, { GridProps } from '@mui/material/Grid';
import { Box } from '@/theme/proxy/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import CsLocalization from 'gac/src/components/elements/CsLocalization/CsLocalization';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Card from '@mui/material/Card';
import GButton from 'gac/src/components/elements/GButton/GButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { styled } from '@/theme/proxy/style';
import LogoLong from '../../../../public/long-logo.svg';

type RegisterBodyProps = { redirectSlot: React.ReactNode } & GridProps;

const RightBox = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  height: '100vh',
}));

const RightImageBox = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  borderRadius: 1,
  height: '100%',
  flexDirection: 'column',
  width: '100%',
  position: 'relative',
  alignItems: 'center',
}));

const LoginLayout: React.FC<RegisterBodyProps> = ({
  children, redirectSlot,
}) => {
  const searchParams = useSearchParams();

  const [title, setTitle] = useState({
    main: 'system.login.main_description',
    sub: 'system.login.sub_description',
  });

  useEffect(() => {
    if (searchParams.get('type')) {
      setTitle(() => ({
        sub: `system.register.${searchParams.get('type')}.sub_description`,
        main: `system.register.${searchParams.get('type')}.left_description`,
      }));
    }
  }, [searchParams]);

  return (<>
        <Grid container minHeight="100vh" sx={{ mt: '5%' }}>
            <Grid item md={12} sm={12}>
                <RightBox px={20}>
                    <RightImageBox>
                        <Box sx={{ mb: 8 }}>
                            <Image
                                priority
                                src={LogoLong}
                                alt="Logo"
                                height={40}
                            />
                        </Box>
                        <Card variant={'elevation'}
                              sx={{
                                p: 10, borderRadius: 5, minWidth: '500px', overflow: 'visible',
                              }}>
                            <Box sx={{ backgroundColor: 'white' }}>
                                {children}
                            </Box>
                        </Card>
                        <Box sx={{ textAlign: 'center', mt: 6 }}>
                            {redirectSlot}
                        </Box>
                        <GButton
                            variant="outlined"
                            sx={{ mt: 6, borderRadius: 12.5 }} color={'inherit'}><ArrowBackIcon/>Back to Home</GButton>
                        <Box bottom={0} pb={8} mt={'5%'} display={'flex'} justifyContent={'space-between'}
                             width={'100%'}>
                            <CsTypography color={'grey.500'}>© 2024 myRightCV. All Rights Reserved.</CsTypography>
                            <Box sx={{ display: 'flex' }}>
                                <Box sx={{ mr: 10 }}>My Account</Box>
                                <Box sx={{ mr: 10 }}>License</Box>
                                <Box sx={{ mr: 10 }}>Terms of Use</Box>
                                <Box sx={{ mr: 10 }}>Blog</Box>
                                <CsLocalization/>
                            </Box>
                        </Box>
                    </RightImageBox>

                </RightBox>
            </Grid>
        </Grid>
    </>);
};

export default LoginLayout;

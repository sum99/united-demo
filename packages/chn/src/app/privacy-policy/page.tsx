'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from '@/components/pages/home/Footer';
import {
  Box, List, ListItem, ListItemText, Typography,
} from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import { translate } from '@/lib/i18n';

export default function Booking() {
  return <>
        <Box sx={{
          height: '50vh',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          position: 'relative',
          width: '100%',
          backgroundImage: 'url("/sample/booking-details.png")',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
          },
        }}>
            <Box sx={{
              backgroundColor: '#02151BB2',
              position: 'absolute',
              top: 0,
              height: '50vh;',
              width: '100%',
            }}>
                <Header/>
                <CsTypography size={'giant'} color={'white.main'} weight={'bold'} textAlign={'center'}
                              component={'div'}>
                    Privacy Policy
                </CsTypography>
            </Box>
        </Box>
        <Box sx={{
          padding: '6% 10% 0 10%',
          position: 'relative',
        }}>

            <Box sx={{ padding: 2 }}>
                <Typography variant="h6" gutterBottom>
                    {translate("privacy.title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.intro")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.accuracy")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.online_security")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.how_use_info_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.how_use_info")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.partner_services")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.third_party_links")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.legal_disclosure")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.info_collect_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.info_collect_intro")}
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary={translate("privacy.info_collect_list_1")}/>
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary={translate("privacy.info_collect_list_2")}/>
                    </ListItem>
                </List>
                <Typography paragraph>
                {translate("privacy.info_collect_sensitive")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.info_share_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.info_share")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.analytics_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.analytics")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.email_policy_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.email_policy")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.protect_personal_info_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.protect_personal_info")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.privacy_updates_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.privacy_updates")}
                </Typography>

                <Typography variant="h6" gutterBottom>
                {translate("privacy.contact_us_title")}
                </Typography>
                <Typography paragraph>
                {translate("privacy.contact_us")}
                </Typography>
            </Box>
        </Box>
        <Footer mt={30}/>
    </>;
}

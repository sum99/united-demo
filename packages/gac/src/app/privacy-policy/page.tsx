'use client';

import React from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import Footer from 'gac/src/components/pages/home/Footer';
import {
  Box, List, ListItem, ListItemText, Typography,
} from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';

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
                    Privacy Notice
                </Typography>
                <Typography paragraph>
                    The Privacy Notice describes the measures we take to protect the security of the information. We are
                    committed to protecting your privacy. We will only use the information that we collect about you
                    lawfully (in accordance with the Data Protection Act 1998).
                </Typography>
                <Typography paragraph>
                    The information we hold will be accurate and up to date. You can check the information that we hold
                    about you by emailing us. If you find any inaccuracies we will delete it or correct it promptly. The
                    personal information which we hold will be held securely in accordance with our internal security
                    policy.
                </Typography>
                <Typography paragraph>
                    We have made every possible effort to secure our website for your protection including security
                    certifications but GAC cannot warrant against any unlawful hacking or leak of information from the
                    internet. GAC cannot ensure or warrant the security of any information you transmit to us via the
                    internet, and you do so at your own risk. Once we have received your transmission, we will use our
                    best efforts to ensure its security on our systems.
                </Typography>

                <Typography variant="h6" gutterBottom>
                    How We Use the Information We Collect?
                </Typography>
                <Typography paragraph>
                    Generally, GAC will use the personal data which you have provided for the purposes of fulfilling
                    your application for any of our services and products, credit checks in the case of applications,
                    and for understanding how we can improve our services to you.
                </Typography>
                <Typography paragraph>
                    Some of GAC’s services may be offered in conjunction with partner companies. In order to provide
                    such co-branded services to you, it may be necessary for us to share your personal information with
                    our partner companies. If you do not want your data to be shared, you can choose not to allow the
                    transfer by not using that particular service.
                </Typography>
                <Typography paragraph>
                    Web sites that have links on our site may collect personally identifiable information about you. The
                    data protection practices of those web sites linked to GAC are not covered by this policy statement.
                    You are advised to check the data protection policies of these third party websites yourself before
                    using those sites.
                </Typography>
                <Typography paragraph>
                    GAC may also disclose your information in special cases when we have reason to believe that
                    disclosing this information is necessary to identify, contact or bring legal action against someone
                    who may be causing injury to or interference with (either intentionally or unintentionally) GAC’s
                    rights or property, other GAC users, or anyone else that could be harmed by such activities. GAC may
                    disclose user information when we believe in good faith that the law requires it.
                </Typography>

                <Typography variant="h6" gutterBottom>
                    Information We Collect
                </Typography>
                <Typography paragraph>
                    All travel information collected is necessary for the purpose of processing and delivering precise
                    Airport Concierge services. GAC collects personal information such as:
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary="1. Name, Address, Phone Numbers, Email Address, Travel Details, Passport Number and Date of Birth (on few instances) for the sole purposes of booking Airport Meet and Greet services to allow Service Providers and Airport Authorities to deliver Airport Concierge services in a successful manner."/>
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="2. Credit/Debit card number, Expiration date and Name on the card for sole purposes of invoicing and/or charging for services."/>
                    </ListItem>
                </List>
                <Typography paragraph>
                    We will never collect sensitive information about you without your explicit consent. Sensitive
                    information is considered as either (1) Credit/Debit card information and/or (2) Passport
                    information and is only collected once to confirm the reservation(s)/booking(s).
                </Typography>

                <Typography variant="h6" gutterBottom>
                    Information We Share
                </Typography>
                <Typography paragraph>
                    GAC does not share any data with any non-related third party. GAC does not share any data for any
                    sales purposes. The only time the relevant data is shared is with our Service partners and that’s
                    only for the purposes of delivering Airport Concierge services. Even with our service partners we
                    never share any financial data but only personal information such as names, passport numbers, date
                    of birth and travel details such as flight numbers, destination, origin of flight and transportation
                    details to and from the airport.
                </Typography>

                <Typography variant="h6" gutterBottom>
                    Analytics
                </Typography>
                <Typography paragraph>
                    This site uses Google web analytics service. Google may record mouse clicks, mouse movements,
                    scrolling activity as well as text you type in this website. This site does not use Google to
                    collect any personally identifiable information entered in this website. For more information see
                    Privacy Policy for Information Collected by the Google Web Analytics Service. We are using the
                    information collected by Google service to see how parts of our site are used and how we can improve
                    the overall experience of our visitors and customers. You can learn more about the Service at
                    www.google.co.uk/intl/en/policies/privacy/.
                </Typography>

                <Typography variant="h6" gutterBottom>
                    Global Airport Concierge Email Policy
                </Typography>
                <Typography paragraph>
                    GAC primarily uses email addresses to keep in touch with customers. GAC sends email confirmations
                    when purchasing/amending/cancelling services. GAC delivers emails straight to your inbox in a timely
                    fashion. Your privacy is important to us and complies with UK and EU law.
                </Typography>

                <Typography variant="h6" gutterBottom>
                    How We Protect Personal Information
                </Typography>
                <Typography paragraph>
                    We maintain administrative, technical and physical safeguards that comply with federal regulations
                    to protect the nonpublic personal information we have about you. We use SSL encryption on the
                    portions of our Site from which we transfer certain personal information.
                </Typography>

                <Typography variant="h6" gutterBottom>
                    Updates to Our Privacy Notice
                </Typography>
                <Typography paragraph>
                    This Privacy Notice may be updated periodically and without prior notice to you to reflect changes
                    in our personal information practices. We will post a prominent notice on our Site to notify you of
                    any significant changes to our Privacy Notice and indicate at the top of the notice when it was most
                    recently updated.
                </Typography>

                <Typography variant="h6" gutterBottom>
                    How to Contact Us?
                </Typography>
                <Typography paragraph>
                    If you have any questions or comments about this Privacy Notice, or if you would like us to update
                    the information we have about you or your preferences, please contact us at +1-866-662-4952,
                    +44-8000-124-007 or +91-000-800-919-0604.
                </Typography>
            </Box>
        </Box>
        <Footer mt={30}/>
    </>;
}

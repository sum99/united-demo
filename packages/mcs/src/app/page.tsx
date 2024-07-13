'use client';

import {Box, Stack} from '@mui/material';
import {styled} from '@/theme/proxy/style';
import {Theme} from '@mui/system';
import CsTypography from '@/components/elements/CsTypography/CsTypography';
import React, {useRef} from 'react';
import BookingMini from '@/components/pages/home/BookingMini';
import {Variants} from 'framer-motion';
import Header from '@/components/elements/AppBar/CsAppBar';
import Link from "next/link";

const flightVariants: Variants = {
    offscreen: {
        x: -350,
        y: 0,
        opacity: 0,
    },
    onscreen: {
        opacity: 1,
        x: -150,
        y: -190,
        transition: {
            type: 'tween',
            bounce: 0.4,
            duration: 0.8,
        },
    },
};

const PaddedBox = styled(Box)(({theme}: { theme: Theme }) => ({
    padding: '30px 10% 0 10%',
}));

const BoxStyled = styled(PaddedBox)(({theme}: { theme: Theme }) => ({}));

const socialVariants: Variants = {
    offscreen: {
        opacity: 0,
        x: 20,
    },
    onscreen: {
        opacity: 1,
        x: 0,
        transition: {
            type: 'spring',
            stiffness: 100,
            damping: 30,
            mass: 1,
            delay: 1,
        },
    },
};

export default function Home() {
    const elementRef = useRef(null);

    const handleBook = () => {
        if (elementRef.current) {
            elementRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }
    };

    return <div style={{width: '100%', height: '100%'}}>
        <Box
            sx={{
                height: '100vh',
                overflow: 'hidden',
                backgroundBlendMode: 'overlay',
                backgroundSize: 'cover',
                position: 'relative',
                width: '100%',
                backgroundImage: 'image-set("/sample/home-background/home-background.webp" type("image/webp"),"/sample/home-background/home-background.avif" type("image/avif"), "/sample/home-background/home-background.png" type("image/png") )',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                },
            }}
        >
            <Box sx={{
                backgroundColor: '#02151b66',
                position: 'absolute',
                top: 0,
                height: '100vh;',
                width: '100%',
            }}>
                <Header/>
                <Box mx={'10%'} mt={'15%'} position={'relative'} mb={65}>
                    <BookingMini/>
                    <Box mb={5}/>
                    <CsTypography size={'mediumLarge'} color={'white.main'} align={'center'} fontWeight={'900'}
                                  component={'div'}>
                        A Mastercard Cardholder's Passport to Luxury and Relaxation. Enjoy exclusive 15% savings on VIP
                        meet and assist services
                    </CsTypography>
                </Box>
            </Box>
        </Box>

        <PaddedBox>
            <CsTypography size={'small'} weight={'bold'}>Seamless Travel. Defined.</CsTypography><br/><br/>
            <CsTypography>Welcome.</CsTypography><br/><br/>
            <CsTypography>
                Mastercard Airport Concierge™ provides enhanced travel benefits for Mastercard cardholders worldwide.
                Our
                substantial range of luxury concierge services make the journey through the airport and beyond as
                stress-free and relaxing as possible.Whether you want to be met at the plane door and fast-tracked
                through
                immigration, need assistance with baggage on departure, or require a chauffeured luxury vehicle upon
                arrival
                – these services and more are just a click away!
            </CsTypography><br/><br/>

            <CsTypography>
                Mastercard Airport Concierge™ services are available at over 700 airports worldwide, with badged
                multilingual concierge greeters and drivers, round the clock customer support and amazing account
                managers.
                Let our travel experts guide you every step of the way making the overall travel experience seamless and
                stress free.
            </CsTypography><br/><br/>

            <CsTypography>
                Your Journey. Your Way
            </CsTypography><br/><br/>
        </PaddedBox>
        <PaddedBox sx={{backgroundColor: "#000", py: 10}}>
            <Stack direction='row' spacing={10}>
                <Link href="#" style={{color: '#ccc', textDecoration: 'none'}}>GAC Terms and Conditions</Link>
                <Link href="#" style={{color: '#ccc', textDecoration: 'none'}}>GAC Privacy Policy</Link>
                <Link href="#" style={{color: '#ccc', textDecoration: 'none'}}> Reset Password</Link>
                <Link href="#" style={{color: '#ccc', textDecoration: 'none'}}> Powered by Global Airport
                    Concierge</Link>
            </Stack>
        </PaddedBox>
    </div>;
}

import React from 'react';
import {
  Box, Card, CardContent,
} from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import GButton from '@/components/elements/GButton/GButton';

export interface User {
    id: number;
    title: string;
    forename: string;
    surname: string;
    email: string;
    tenant_id: number;
    created_by: number;
    updated_by: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    ref: string | null;
    name: {
        title: string;
        forename: string;
        surname: string;
    };
}

export default function BookerInfo({ booker, handleNew }: { booker: User }) {
  return <Card sx={{ backgroundColor: 'grey.300' }}>
        <CardContent>
            <CsTypography size={'small'} weight={'bold'} component="div">
                {booker.name.forename} {booker.name.surname}
            </CsTypography>
            <Box mb={2}/>
            <CsTypography size={'small'} component="div">
                Email: {booker.email}
            </CsTypography>
            <CsTypography size={'small'} component="div">
               Phone: {booker.contacts?.find((item) => item.type === 'phone')?.value ?? ''}
            </CsTypography>
            <Box mt={4}/>
            <GButton onClick={handleNew}>Edit</GButton>
        </CardContent>
    </Card>;
}

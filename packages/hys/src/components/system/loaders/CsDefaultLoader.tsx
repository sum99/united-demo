import * as React from 'react';
import { Box, Grid, Skeleton } from '@//theme/proxy/material';

export default function CsDefaultLoader() {
  return (
        <Grid container minHeight="100vh">
            <Grid item md={12} sm={12} sx={{ display: { sm: 'none', xs: 'none', md: 'block' } }}>
                <Box
                    px={20}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      height: '100vh',
                    }}
                >
                    <Box
                        px={20}
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          borderRadius: 1,
                          height: '100%',
                          width: '100%',
                          flexDirection: 'column',
                        }}>
                        <Skeleton animation="wave" sx={{ maxWidth: { lg: 'sm' } }} height={500} width={'100%'}/>
                    </Box>
                </Box>
            </Grid>
        </Grid>
  );
}

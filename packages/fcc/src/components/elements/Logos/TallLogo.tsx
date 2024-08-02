import { Box } from '@mui/material';
import { BoxOwnProps } from '@mui/system';
import React from 'react';

export default function TallLogo(props: BoxOwnProps) {
  return <Box display={'inline-block'} sx={{ width: 'fill-available', maxWidth: '220px' }} {...props}>
        <Box
            display={'inline-block'}
            sx={{
              backgroundColor: '#000',
              p: 4,
              borderRadius: 1,
              width: 'fill-available',
            }}>
            <img src={'/logo.png'} alt={''} style={{ width: 'inherit', maxWidth: '180px' }}/>
        </Box>
    </Box>;
}

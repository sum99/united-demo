import { Box } from '@mui/material';
import { BoxOwnProps } from '@mui/system';
import Image from 'next/image';
import React from 'react';

export default function TallLogo(props: BoxOwnProps) {
  return <Box display={'inline-block'} {...props} sx={{
    backgroundColor: '#747474',
    p: 4,
    borderRadius: 1,
    width: 'auto',
    display: 'inline-block',
  }}>
        <Image src={'/logo.png'} width={180} height={16} alt={''}/>
    </Box>;
}

import { Box } from '@mui/system';
import { ImageProps } from 'next/image';
import * as React from 'react';

function CsLongLogo(props: ImageProps | any) {
  return <Box sx={{
    flexGrow: 1,
    display: {
      xs: 'none',
      sm: 'block',
    },
  }}>
    </Box>;
}

export default CsLongLogo;

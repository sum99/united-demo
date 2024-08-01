import { Box } from '@mui/material';
import { BoxOwnProps } from '@mui/system';

export default function TallLogo(props: BoxOwnProps) {
  return <Box display={'inline-block'} sx={{ width: 'fill-available' }} {...props}>
        <img src={'/logo.png'} alt={''} style={{ width: 'inherit', maxWidth: '250px' }} />
    </Box>;
}

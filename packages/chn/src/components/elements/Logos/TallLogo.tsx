import { Box } from '@mui/material';
import { BoxOwnProps } from '@mui/system';
import { useTheme } from '@mui/material/styles';
import Image from 'next/image';

export default function TallLogo(props: BoxOwnProps) {
  const theme = useTheme();

  return <Box display={'inline-block'} {...props}>
         <Image src={'/travelzen-logo.png'} alt={''} height={156} width={112}/>
    </Box>;
}

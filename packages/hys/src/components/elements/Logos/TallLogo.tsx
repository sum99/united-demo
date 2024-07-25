import { Box } from '@mui/material';
import { BoxOwnProps } from '@mui/system';
import { useTheme } from '@mui/material/styles';
import Image from 'next/image';

export default function TallLogo(props: BoxOwnProps) {
  const theme = useTheme();

  return <Box display={'inline-block'} {...props}>
        <Image src={'/logo.png'} alt={''} height={50} width={280}/>
    </Box>;
}

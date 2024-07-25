import React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import { BoxOwnProps, keyframes } from '@mui/system';
import { Box } from '@mui/material';

// Define the custom component styles
const BlobContainer = styled(Box)({
  display: 'inline-block',
});

const rippleAnimation = keyframes`
    0% {
        opacity: 1;
        transform: scale(0)
    }
    100% {
        opacity: 0;
        transform: scale(5)
    }
`;

const Blob = styled('div')(({ color }: { color: string }) => ({
  background: color,
  position: 'absolute',
  borderRadius: '50%',
  height: '5px',
  width: '5px',
  zIndex: 10,
  transform: 'scale(1)',
  animation: `${rippleAnimation} 2s infinite`,
  '&:nth-child(1)': {
    animation: 'none',
    height: '4px',
    width: '4px',
  },
  '&:nth-child(2)': {
    animationDelay: '0.6s',
  },
  '&:nth-child(3)': {
    animationDelay: '0.9s',
  },
}));

export default function PulsingBlo(props: BoxOwnProps) {
  const theme = useTheme();

  const getPrimaryColor: (value) => any = (value) => {
    const keys = value.split('.');
    return keys.reduce((acc: { [x: string]: any; }, key: string | number) => acc[key], theme.palette);
  };

  return <BlobContainer position={'absolute'} {...props}>
        <Blob color={getPrimaryColor(props.color ?? 'secondary.main') as string}/>
        <Blob color={getPrimaryColor(props.color ?? 'secondary.main') as string}/>
        <Blob color={getPrimaryColor(props.color ?? 'secondary.main') as string}/>
        <Blob color={getPrimaryColor(props.color ?? 'secondary.main') as string}/>
    </BlobContainer>;
}

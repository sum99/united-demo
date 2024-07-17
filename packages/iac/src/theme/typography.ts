import { Inter } from 'next/font/google';
import { NextFont } from 'next/dist/compiled/@next/font';
import { TypographyOptions } from '@mui/material/styles/createTypography';

export const inter: NextFont = Inter({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'Arial', 'sans-serif'],
});

const typography: TypographyOptions | any = {
  fontFamily: inter.style.fontFamily,
  fontSize: 16,
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 600,
  fontWeightBold: 800,
  regular: {},
  body1: {
    lineHeight: 'normal',
  },
};

export default typography;

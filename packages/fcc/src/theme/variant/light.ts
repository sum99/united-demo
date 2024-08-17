import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';

const Light: PaletteOptions | { black: PaletteColorOptions, white: PaletteColorOptions } = {
  mode: 'light',
  primary: {
    main: '#000000',
    light: '#333333',
    dark: '#000000',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#333333',
    light: '#333333',
    dark: '#000000',
  },
  text: {
    primary: '#000000',
    secondary: '#666666',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
    box: 'rgba(0,0,0,0.1)',
  },
  black: {
    main: '#000000',
    light: '#333333',
    dark: '#000000',
    contrastText: '#ffffff',
  },
  white: {
    main: '#ffffff',
    light: '#f0f0f0',
    dark: '#e6e6e6',
    contrastText: '#000000',
  },
};
export default Light;

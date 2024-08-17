import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';

const Light: PaletteOptions | { black: PaletteColorOptions, white: PaletteColorOptions } = {
  mode: 'light',
  primary: {
    main: '#4c774e',
    light: '#6b936d',
    dark: '#355538',
  },
  secondary: {
    main: '#e8740f',
    light: '#f08e3b',
    dark: '#a6520b',
  },
  text: {
    primary: '#333333',
    secondary: '#999999',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
    box: '#ededed',
  },
  black: {
    main: '#000000',
    light: '#231f20',
    dark: '#333333',
    contrastText: '#ffffff',
  },
  white: {
    main: '#ffffff',
    light: 'rgba(255, 255, 255, 0.3)',
    dark: '#e6e7e8',
    contrastText: '#000000',
  },
};
export default Light;

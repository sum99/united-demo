import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';

const Light: PaletteOptions | { black: PaletteColorOptions, white: PaletteColorOptions } = {
  mode: 'light',
  primary: {
    main: '#000000',
    light: '#231f20',
    dark: '#333333',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#00427C',
    light: '#336998',
    dark: '#002A50',
  },
  text: {
    primary: '#336998',
    secondary: '#999999',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
  },
  black: {
    main: '#00427C',
    light: '#336998',
    dark: '#002A50',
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

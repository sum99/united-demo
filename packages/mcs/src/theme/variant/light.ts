import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';

const Light: PaletteOptions | { black: PaletteColorOptions, white: PaletteColorOptions } = {
  mode: 'light',
  primary: {
    main: '#E45205',
    light: '#ff5702',
    dark: '#cd4905',
  },
  secondary: {
    main: '#933002',
    light: '#a83802',
    dark: '#cd4905',
  },
  text: {
    primary: '#333333',
    secondary: '#999999',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
  },
  black: {
    main: '#000',
    light: '#231f20',
    dark: '#333',
    contrastText: '#fff',
  },
  white: {
    main: '#ffffff',
    light: alpha('#ffffff', 0.3),
    dark: '#e6e7e8',
    contrastText: '#000',
  },
};
export default Light;

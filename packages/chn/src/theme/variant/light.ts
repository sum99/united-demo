import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';

const Light: PaletteOptions | {
    black: PaletteColorOptions,
    white: PaletteColorOptions,
    background: PaletteColorOptions | any
} = {
  mode: 'light',
  primary: {
    main: '#a40000',
    light: '#D50000',
    dark: '#720000',
  },
  secondary: {
    main: '#eec900',
    light: '#FFDF36',
    dark: '#A68C00',
  },
  text: {
    primary: '#333333',
    secondary: '#999999',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
    box: '#ededed',
    text: '#333333',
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

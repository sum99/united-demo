import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';

const Light: PaletteOptions | {
    black: PaletteColorOptions,
    white: PaletteColorOptions,
    background: PaletteColorOptions | any
} = {
  mode: 'light',
  primary: {
    main: '#70c5bc',
    light: '#9cd6d1',
    dark: '#008074',
  },
  secondary: {
    main: '#084C61',
    light: '#0a5d77',
    dark: '#05303D',
  },
  text: {
    primary: '#333333',
    secondary: '#999999',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
    box: '#084C61',
    text: '#fff',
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

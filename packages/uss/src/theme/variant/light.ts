import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';
import { darken } from '@mui/system/colorManipulator';

const Light: PaletteOptions | { black: PaletteColorOptions, white: PaletteColorOptions } = {
  mode: 'light',
  primary: {
    main: '#005daa',
    light: alpha('#005daa', 0.3),
    dark: darken('#005daa', 0.2),
  },
  secondary: {
    main: darken('#005daa', 0.1),
    light: alpha('#005daa', 0.5),
    dark: darken('#005daa', 0.3),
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

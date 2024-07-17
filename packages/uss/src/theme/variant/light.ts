import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';
import { darken } from '@mui/system/colorManipulator';

const Light: PaletteOptions | { black: PaletteColorOptions, white: PaletteColorOptions } = {
  mode: 'light',
  primary: {
    main: '#1414d2',
    light: 'rgba(20, 20, 210, 0.3)',
    dark: '#1010a8',
  },
  secondary: {
    main: '#000',
    light: 'rgba(0, 0, 0, 0.5)',
    dark: '#000',
  },
  text: {
    primary: '#292929',
    secondary: '#999999',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
  },
  black: {
    main: '#000',
    light: '#231f20',
    dark: '#333333',
    contrastText: '#ffffff',
  },
  white: {
    main: '#ffffff',
    light: 'rgba(255, 255, 255, 0.3)',
    dark: '#e6e6e6',
    contrastText: '#000',
  },
};
export default Light;

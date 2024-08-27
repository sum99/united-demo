import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';
import { darken } from '@mui/system/colorManipulator';

const Light: PaletteOptions | {
    black: PaletteColorOptions,
    white: PaletteColorOptions,
    background: PaletteColorOptions | any
} = {
  mode: 'light',
  primary: {
    main: '#1414d2',
    light: 'rgba(20, 20, 210, 0.3)',
    dark: '#1010a8',
  },
  secondary: {
    main: '#002244',
    light: 'rgba(0, 0, 0, 0.5)',
    dark: '#000',
  },
  text: {
    primary: '#000000',
    secondary: '#070707',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
  },
  black: {
    main: '#ffffff',
    light: '#231f20',
    dark: '#333333',
    contrastText: '#ff0000',
  },
  white: {
    main: '#ffffff',
    light: 'rgba(0,0,0,0.3)',
    dark: '#e6e6e6',
    contrastText: '#000',
  },
  common: {
    white: '#1414d2',
  },
};
export default Light;

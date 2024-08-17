import { PaletteColorOptions, PaletteOptions } from '@mui/material/styles/createPalette';
import { alpha } from '@mui/material';

const Light: PaletteOptions | { black: PaletteColorOptions, white: PaletteColorOptions, background: PaletteColorOptions | any } = {
  mode: 'light',
  primary: {
    main: '#F8AB01',
    light: '#FBC34E',
    dark: '#B57A00',
  },
  secondary: {
    main: '#00427C',
    light: '#336998',
    dark: '#002A50',
  },
  text: {
    primary: '#333333',
    secondary: '#999999',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
    box: '#08467d',
    text: '#fff',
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

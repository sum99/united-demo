import { createTheme } from '@mui/material/styles';

import { PaletteOptions } from '@mui/material/styles/createPalette';
import components from '@/theme/components';
import variants from './variant';
import typography from './typography';
import breakpoints from './breakpoints';
import shadows from './shadows';

function makeTheme(variant: PaletteOptions) {
  return createTheme(
    {
      spacing: 4,
      breakpoints,
      typography,
      shadows,
      palette: variant,
      components,
    },
  );
}

const theme = (mode: 'dark' | 'light') => {
  const selectedVariants: PaletteOptions = variants[mode];

  return makeTheme(selectedVariants);
};

export default theme;

'use client';

import { makeStyles } from '@/theme/proxy/style';
import { Theme } from '@mui/system';

const useStyles = makeStyles((theme: Theme) => ({
  rightBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    height: '100vh',
  },
  rightImageBox: {
    display: 'flex',
    justifyContent: 'center',
    borderRadius: 1,
    height: '100%',
    flexDirection: 'column',
    width: '100%',
    position: 'relative',
    alignItems: 'center',
  },

}));

export default useStyles;

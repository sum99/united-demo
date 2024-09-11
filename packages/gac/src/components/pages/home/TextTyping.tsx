import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';
import { animated, useTransition } from '@react-spring/web';
import { Box } from '@mui/material';
import { translate } from '@/lib/i18n';
import { useTheme } from '@mui/material/styles';
import CsTypography from '@/components/elements/CsTypography/CsTypography';

export default function TextTyping() {
  const ref = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [items, set] = useState<string[]>([]);
  const theme = useTheme();
  const transitions = useTransition(items, {
    from: {
      opacity: 0,
      height: 0,
      innerHeight: 0,
      transform: 'perspective(600px) rotateX(0deg)',
      color: '#ffffff',
    },
    enter: [
      { opacity: 1, height: 80, innerHeight: 80 },
      { transform: 'perspective(600px) rotateX(180deg)', color: '#ffffff' },
      { transform: 'perspective(600px) rotateX(0deg)' },
    ],
    leave: [{ color: '#9cd6d1' }, { innerHeight: 0 }, { opacity: 0, height: 0 }],
    update: { color: '#ffffff' },
  });

  const reset = useCallback(() => {
    ref.current.forEach(clearTimeout);
    ref.current = [];
    set([]);
    ref.current.push(setTimeout(() => set([translate('home.headline.one'), translate('home.headline.two'), translate('home.headline.three')]), 200));
  }, []);

  useEffect(() => {
    reset();
    return () => ref.current.forEach(clearTimeout);
  }, []);

  return (
        <Box sx={{ cursor: 'pointer' }}>
            {transitions(({ innerHeight, ...rest }, item) => (
                <animated.div style={rest} onClick={reset}>
                  <animated.div style={{ height: innerHeight }}><CsTypography size={'giant'} weight={'extraBold'}>{item}</CsTypography></animated.div>
                </animated.div>
            ))}
        </Box>
  );
}

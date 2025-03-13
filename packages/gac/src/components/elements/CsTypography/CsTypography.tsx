'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import { Typography } from '@/theme/proxy/material';
import { useTranslation } from 'react-i18next';
import { TypographyProps } from '@mui/system';
import { CommonProps } from '@mui/material/OverridableComponent';
import translateText from '@/services/translateHelper';
import { Skeleton, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';

export interface CsTypographyProps extends TypographyProps, CommonProps {
    children: string | ReactNode;
    /**
     * All the sizes
     * @thin 100
     * @extraLight 200
     * @light  300
     * @regular 400
     * @medium 500
     * @semiBold 600
     * @bold 700
     * @extraBold 800
     * @black 900
     */
    weight?: 'thin' | 'extraLight' | 'light' | 'regular' | 'medium' | 'semiBold' | 'bold' | 'extraBold' | 'black' | number;
    /**
     * All the sizes
     * @tinyText 0.875rem // 14px
     * @verySmall 0.9375rem // 15px
     * @extraSmall 1rem // 16px
     * @small 1.125rem // 18px
     * @smallish 1.25rem // 20px
     * @regular 1.375rem // 22px
     * @medium 1.5625rem // 25px
     * @mediumLarge 1.875rem // 30px
     * @large 2.8125rem // 45px
     * @extraLarge 3.4375rem // 55px
     * @giant 4.375rem // 70px
     * @massive 4.4375rem // 71px
     * @huge 5rem // 80px
     * @colossal 6.25rem // 100px
     * @default 'extraSmall'
     */
    size?: 'tinyText' | 'verySmall' | 'extraSmall' | 'small' | 'smallish' | 'regular' | 'medium' | 'mediumLarge' | 'large' | 'extraLarge' | 'giant' | 'massive' | 'huge' | 'colossal' | number;
    translate?: boolean | null;
    color?: string;
    variable?: any;
    component?: React.ElementType;
    align?: 'inherit' | 'left' | 'center' | 'right' | 'justify';

    [key: string]: any;
}

const getFontWeight = (currentWeight: string | undefined | number) => {
  switch (currentWeight) {
    case 'thin':
      return { fontWeight: '100' };
    case 'extraLight':
      return { fontWeight: '200' };
    case 'light':
      return { fontWeight: '300' };
    case 'regular':
      return { fontWeight: '400' };
    case 'medium':
      return { fontWeight: '500' };
    case 'semiBold':
      return { fontWeight: '600' };
    case 'bold':
      return { fontWeight: '700' };
    case 'extraBold':
      return { fontWeight: '800' };
    case 'black':
      return { fontWeight: '900' };
    default:
      if (typeof currentWeight === 'number') {
        return { fontWeight: currentWeight.toString() };
      }
      return {};
  }
};
const getFontSize = (currentSize: string | undefined | number, matchDownMd:boolean, matchDownLg:boolean) => {
  switch (currentSize) {
    case 'tinyText':
      return { fontSize: '0.875rem' }; // 14px
    case 'verySmall':
      return { fontSize: '0.9375rem' }; // 15px
    case 'extraSmall':
      return { fontSize: '1rem' }; // 16px
    case 'small':
      return { fontSize: '1.125rem' }; // 18px
    case 'smallish':
      return { fontSize: matchDownMd ? '1rem' : '1.25rem' }; // 20px
    case 'regular':
      return { fontSize: '1.375rem' }; // 22px
    case 'medium':
      return { fontSize: matchDownMd ? '1rem' : '1.5625rem' }; // 45px
    case 'mediumLarge':
      return { fontSize: '1.875rem' }; // 30px
    case 'large':
      return { fontSize: matchDownMd ? '1.5rem' : '2.8125rem' }; // 45px
    case 'extraLarge':
      return { fontSize: '3.4375rem' }; // 55px
    case 'giant':
      return { fontSize: matchDownLg ? '3.5rem' : '4.375rem' }; // 70px
    case 'massive':
      return { fontSize: '4.4375rem' }; // 71px
    case 'huge':
      return { fontSize: '5rem' }; // 80px
    default:
      if (typeof currentSize === 'number') {
        return { fontSize: `${currentSize / 16}rem` }; // Convert pixels to rem
      }
      return {};
  }
};
const CsTypography = ({
  children,
  weight = 'regular',
  size = 'extraSmall',
  translate = true,
  variable = {},
  ...otherProps
}: CsTypographyProps) => {
  const [content, setContent] = useState<React.ReactNode | string>('');
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const matchDownMd = useMediaQuery(theme.breakpoints.down('sm'));
  const matchDownLg = useMediaQuery(theme.breakpoints.down('lg'));

  const {
    t,
    i18n,
  } = useTranslation();

  const updatedProps = {
    ...otherProps,
    ...getFontWeight(weight),
    ...getFontSize(size, matchDownMd, matchDownLg),
  };

  useEffect(() => {
    let text: null | string = null;

    const allChildrenAreStrings = Array.isArray(children) && children.every((child) => typeof child === 'string');

    if (allChildrenAreStrings) {
      text = children.join(' ');
    } else if (typeof children !== 'object') {
      text = (children ?? '').toString();
    }

    if (translate && text) {
      if (!i18n.exists(text) && i18n?.language) {
        setLoading(true);
        translateText(text, i18n.language).then((translatedText) => {
          setContent(translatedText);
        }).finally(() => {
          setLoading(false);
        });
      } else {
        setContent(t(text, variable));
        setLoading(false);
      }
    } else {
      setContent(children);
      setLoading(false);
    }
  }, [children]);

  if (loading) {
    return <Skeleton variant={'text'} sx={{ width: 'inherit', height: '30px' }}/>;
  }

  return (
        <Typography variant={'regular' as any} {...updatedProps} >
            {content}
        </Typography>
  );
};

export default CsTypography;

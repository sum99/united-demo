import { styled } from '@/theme/proxy/style';
import {
  CardContent, CardContentProps, CardHeaderProps, CardProps,
} from '@mui/material';
import { Theme } from '@mui/system';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';

interface TicketProps extends CardProps {
    backgroundColor?: string;
    reflectColor?: string;
}

export const Ticket = styled(Card)<TicketProps>(
  ({
    theme, backgroundColor, reflectColor,
  }: { theme: Theme } & TicketProps) => {
    const getPrimaryColor: (value: string) => any = (value) => {
      const keys = value.split('.');
      return keys.reduce((acc: { [x: string]: any; }, key: string | number) => acc[key], theme.palette);
    };

    return {
      borderRadius: '10px',
      backgroundColor: backgroundColor ? getPrimaryColor(backgroundColor) : theme.palette.white.main,
      border: 'solid 1px',
      borderColor: theme.palette.grey[300],
      overflow: 'visible',
      position: 'relative',
      '&::before': {
        content: "''",
        position: 'absolute',
        left: '-2px',
        bottom: 'calc(50% - 12px)',
        width: '15px',
        height: '24px',
        backgroundColor: reflectColor ? getPrimaryColor(reflectColor) : '#e7eef0',
        borderTopLeftRadius: 0,
        borderTopRightRadius: '20px',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: '20px',
        border: 'inherit',
        borderLeft: '1px solid transparent',
      },
      '&::after': {
        content: "''",
        position: 'absolute',
        right: '-2px',
        bottom: 'calc(50% - 12px)',
        width: '15px',
        height: '24px',
        backgroundColor: reflectColor ? getPrimaryColor(reflectColor) : '#e7eef0',
        borderTopRightRadius: 0,
        borderTopLeftRadius: '20px',
        borderBottomRightRadius: 0,
        borderBottomLeftRadius: '20px',
        border: 'inherit',
        borderRight: '1px solid transparent',
      },
    };
  },
);

export const TicketContent = styled(CardContent)<CardContentProps>(() => ({
  borderRadius: '10px',
  padding: '2rem',
  paddingRight: '5%',
  paddingLeft: '5%',
}));
export const TicketHeader = styled(CardHeader)<CardHeaderProps | { backgroundColor?: string }>(
  ({ theme, backgroundColor }: { theme: Theme, backgroundColor?: string }) => {
    const getPrimaryColor: (value: string) => any = (value) => {
      const keys = value.split('.');
      return keys.reduce((acc: { [x: string]: any; }, key: string | number) => acc[key], theme.palette);
    };

    return {
      borderTopLeftRadius: 'inherit',
      borderTopRightRadius: 'inherit',
      backgroundColor: backgroundColor ? getPrimaryColor(backgroundColor) : theme.palette.white.main,
      paddingTop: '0.2rem',
      paddingBottom: '0.5rem',
      paddingRight: '5%',
      paddingLeft: '5%',
    };
  },
);

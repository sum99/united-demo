import React, { forwardRef } from 'react';
import { Box, Checkbox, CheckboxProps } from '@/theme/proxy/material';
import { Done } from '@/theme/proxy/icons';
import { styled } from '@mui/material/styles';

type CsCheckboxProps = CheckboxProps;

interface StyledIconProps {
    error: boolean;
}

const Icon = styled('span', { shouldForwardProp: (prop) => prop !== 'error' })<StyledIconProps>(
  ({ theme, error }) => ({
    borderRadius: '0.25rem',
    height: '1.25rem',
    width: '1.25rem',
    border: `0.0625rem solid ${error ? theme.palette.error.main : theme.palette.grey['400']}`,
    background: theme.palette.common.white,
  }),
);

const StyledCheckbox = styled(Checkbox)({
  background: ({ theme }) => theme.palette.primary.main,
  color: ({ theme }) => theme.palette.primary.contrastText,
  height: '1.25rem',
  width: '1.25rem',
  borderRadius: '0.25rem',

  '& .MuiIconButton-root': {
    padding: 0,
  },
});

const StyledDoneIcon = styled(Done)({
  height: '1rem !important',
  width: 'inherit !important',
  marginTop: '0.125rem',
  display: 'block',
});

const CsBaseCheckbox = forwardRef((props: CsCheckboxProps, ref) => {
  const { error = false, ...rest } = props;

  return (
        <StyledCheckbox
            ref={ref}
            icon={<Icon error={error}/>}
            checkedIcon={<Box className="checkbox"><StyledDoneIcon/></Box>}
            {...rest}
        />
  );
});

CsBaseCheckbox.displayName = 'CsBaseCheckbox';

export default CsBaseCheckbox;

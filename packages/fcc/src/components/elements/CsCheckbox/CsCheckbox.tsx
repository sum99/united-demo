'use client';

import React, { forwardRef } from 'react';
import { Theme } from '@mui/system';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { Controller } from 'react-hook-form';
import { Alert, FormControlLabel } from '@mui/material';
import CsBaseCheckbox from 'gac/src/components/elements/CsCheckbox/CsBaseCheckbox';
import { styled } from '@/theme/proxy/style';
import { Done } from '@/theme/proxy/icons';
import { Box, CheckboxProps } from '@/theme/proxy/material';

type CsCheckboxProps = CheckboxProps

const useStyles = makeStyles((theme: Theme) => ({
  checkbox: {
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    height: '1.25rem',
    width: '1.25rem',
    borderRadius: '0.25rem',
  },
  icon: {
    height: '1rem !important',
    width: 'inherit !important',
    marginTop: '0.125rem',
  },
}));

const Icon = styled('span')(({
  theme,
  error,
}: { theme: Theme, error: string }) => ({
  borderRadius: '0.25rem',
  height: '1.25rem',
  width: '1.25rem',
  border: `0.0625rem solid ${+error ? theme.palette.error.main : theme.palette.grey['400']}`,
  background: `0.0625rem solid ${theme.palette.common.white}`,
}));

function CheckedIcon() {
  const classes = useStyles();

  return <Box className={classes.checkbox}><Done className={classes.icon}/></Box>;
}

const CsCheckbox: React.ForwardRefRenderFunction<unknown, CsCheckboxProps | any | {
    error?: boolean,
    helperText?: string
}> = (({
  label,
  labelProps,
  control,
  name = '',
  error = false,
  helperText = null,
  ...props
}, ref) => (

    <>
        <FormControlLabel
            ref={ref}
            control={<Controller
                name={name as never}
                control={control}
                render={({ field }) => <CsBaseCheckbox
                    {...props}
                    {...field}
                />}
            />}
            componentsProps={{ typography: { color: 'grey.500' } }}
            label={<CsTypography sx={{ select: false }} {...labelProps}>{label}</CsTypography>}
        />
        {helperText
            && <>
                <Box mb={1}/>
                <Alert severity="error" variant={'filled'} icon={<></>} sx={{ p: '0.1rem' }}>
                    <CsTypography {...labelProps}>{helperText}</CsTypography>
                </Alert>
            </>
        }
    </>
));

export default forwardRef(CsCheckbox);

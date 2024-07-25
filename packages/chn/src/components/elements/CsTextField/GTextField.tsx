'use client';

import React, { forwardRef } from 'react';
import { TextFieldProps } from '@/theme/proxy/material';
import CsTypography, { CsTypographyProps } from 'gac/src/components/elements/CsTypography/CsTypography';
import { Box } from '@mui/system';
import { Controller } from 'react-hook-form';
import { Control } from 'react-hook-form/dist/types';
import { TextField } from '@mui/material';

type GTextFieldProps = TextFieldProps & {
    labelProps?: CsTypographyProps;
    control?: Control<any>;
    name?: string;
};

const GTextField = forwardRef<HTMLDivElement, GTextFieldProps>(({
  label,
  labelProps,
  control,
  name = '',
  ...props
}, ref) => (
    <label>
        {label && <>
            <CsTypography weight="semi" variant="small" {...labelProps}>{label}</CsTypography>
            <Box mb={1}/>
        </>}
        <Controller
            control={control}
            name={name as never}
            render={({ field }) => {
              const textBoxProps = { ...props, ...field, value: field.value ?? '' };
              return <TextField {...textBoxProps} ref={ref as never}/>;
            }}
        />
    </label>
));

GTextField.displayName = 'GTextField';

export default GTextField;

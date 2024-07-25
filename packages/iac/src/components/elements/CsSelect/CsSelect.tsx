import React, { forwardRef } from 'react';
import { Alert, SelectProps } from '@mui/material';
import CsTypography, { CsTypographyProps } from 'gac/src/components/elements/CsTypography/CsTypography';
import { Box } from '@mui/system';
import { Controller, RegisterOptions } from 'react-hook-form';
import { Control } from 'react-hook-form/dist/types';
import CsBaseSelect from 'gac/src/components/elements/CsSelect/CsBaseSelect';

interface CsSelectProps extends SelectProps {
    options?: { value: any; label: string }[];
    control?: Control<any>;
    labelProps?: CsTypographyProps;
    rules?: RegisterOptions;
    error?: boolean,
    helperText?: string,
}

const CsSelect: React.ForwardRefRenderFunction<
    HTMLSelectElement,
    CsSelectProps
> = (
  {
    options = [],
    labelProps,
    label,
    control,
    name = '',
    rules,
    helperText = null,
    ...props
  },
  ref,
) => (
    <>
        {label && (
            <>
                <CsTypography weight="semi" variant="small" {...labelProps}>
                    {label}
                </CsTypography>
                <Box mb={1}/>
            </>
        )}
        <Controller
            name={name as never}
            control={control as any}
            rules={rules}
            defaultValue={!props.multiple ? '' : [] as any}
            render={({ field }) => (
                <CsBaseSelect options={options} fullWidth {...props} {...field} ref={ref}/>
            )}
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
);

export default forwardRef(CsSelect);

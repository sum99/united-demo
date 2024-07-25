import React from 'react';
import {
  Chip, FormControlLabel, MenuItem, Select, SelectProps,
} from '@mui/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import CsBaseCheckbox from 'gac/src/components/elements/CsCheckbox/CsBaseCheckbox';
import styled from '@mui/material/styles/styled';

interface CsBaseSelectProps extends SelectProps {
    options?: any;
    value?: any;
}

const StyledSelect = styled(Select)`
  width: 100%;
`;

function CsBaseSelect(props: CsBaseSelectProps) {
  const {
    options, value, multiple, placeholder,
  } = props;

  return (
        <StyledSelect
            displayEmpty
            defaultValue={!multiple ? '' : []}
            fullWidth
            size="small"
            {...props}
            renderValue={(selected: string[] | any) => {
              const selectedItem = multiple ? options.find((option: any) => option.value === selected[0]) : options.find((option: any) => option.value === selected);

              if (!selected || selected.length === 0) {
                return (
                        <CsTypography color="grey.450" weight="semi">
                            {placeholder}
                        </CsTypography>
                );
              }

              if (multiple && selected) {
                return selected.length === 1 ? (
                  selectedItem.label
                ) : (
                        <>
                            {selectedItem.label}{' '}
                            <Chip
                                title={selected.join(', ')}
                                size="small"
                                label={`${selected.length - 1}+`}
                            />
                        </>
                );
              }

              return selectedItem?.label;
            }}
        >
            <MenuItem disabled value="">
                {placeholder}
            </MenuItem>

            {options.map((option: any) => (
                <MenuItem key={option.value} value={option.value}>
                    {multiple ? (
                        <FormControlLabel
                            control={
                                <CsBaseCheckbox
                                    checked={value.indexOf(option.value) > -1}
                                    size="small"
                                    sx={{ p: 0, mx: 2 }}
                                />
                            }
                            label={option.label}
                        />
                    ) : (
                      option.label
                    )}
                </MenuItem>
            ))}
        </StyledSelect>
  );
}

export default CsBaseSelect;

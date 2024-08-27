import * as React from 'react';
import { NumberInputProps, Unstable_NumberInput as BaseNumberInput } from '@mui/base/Unstable_NumberInput';
import { styled } from '@mui/system';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

const NumberInput = React.forwardRef((
  props: NumberInputProps,
  ref: React.ForwardedRef<HTMLDivElement>,
) => (
    <BaseNumberInput
        slots={{
          root: StyledInputRoot,
          input: StyledInput,
          incrementButton: StyledButton,
          decrementButton: StyledButton,
        }}
        slotProps={{
          incrementButton: {
            children: <AddIcon fontSize="small"/>,
            className: 'increment',
          },
          decrementButton: {
            children: <RemoveIcon fontSize="small"/>,
          },
        }}
        {...props}
        ref={ref}
    />
));

export default function GNumberInput(props: React.JSX.IntrinsicAttributes & Omit<NumberInputProps, 'ref'> & React.RefAttributes<HTMLDivElement>) {
  return <NumberInput aria-label="Quantity Input" min={1} max={99} {...props}/>;
}

const StyledInputRoot = styled('div')(
  ({ theme }) => `
  font-weight: 400;
  color: ${theme.palette.mode === 'dark' ? theme.palette.grey[300] : theme.palette.grey[500]};
  display: flex;
  flex-flow: row nowrap;
  justify-content: center;
  align-items: center;
`,
);

const StyledInput = styled('input')(
  ({ theme }) => `
  font-size: 0.875rem;
  font-family: inherit;
  font-weight: 400;
  line-height: 1.375;
  color: ${theme.palette.mode === 'dark' ? theme.palette.grey[300] : theme.palette.grey[900]};
  background: ${theme.palette.mode === 'dark' ? theme.palette.grey[900] : '#fff'};
  border: 1px solid ${theme.palette.mode === 'dark' ? theme.palette.grey[700] : theme.palette.grey[200]};
  box-shadow: 0px 2px 4px ${
  theme.palette.mode === 'dark' ? 'rgba(0,0,0, 0.5)' : 'rgba(0,0,0, 0.05)'
};
  border-radius: 8px;
  margin: 0 8px;
  padding: 8px 10px;
  outline: 0;
  min-width: 0;
  width: 4rem;
  text-align: center;

  &:hover {
    border-color: ${theme.palette.primary.main};
  }

  &:focus {
    border-color: ${theme.palette.primary.main};
    box-shadow: 0 0 0 3px ${theme.palette.mode === 'dark' ? theme.palette.primary.dark : theme.palette.primary.main};
  }

  &:focus-visible {
    outline: 0;
  }
`,
);

const StyledButton = styled('button')(
  ({ theme }) => `
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 0.875rem;
  box-sizing: border-box;
  line-height: 1.5;
  border: 1px solid;
  border-radius: 999px;
  border-color: ${theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[200]};
  background: ${theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[50]};
  color: ${theme.palette.mode === 'dark' ? theme.palette.grey[200] : theme.palette.grey[900]};
  width: 32px;
  height: 32px;
  display: flex;
  flex-flow: row nowrap;
  justify-content: center;
  align-items: center;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 120ms;

  &:hover {
    cursor: pointer;
    background: ${theme.palette.mode === 'dark' ? theme.palette.primary.dark : theme.palette.primary.main};
    border-color: ${theme.palette.mode === 'dark' ? theme.palette.primary.dark : theme.palette.primary.main};
    color: ${theme.palette.grey[50]};
  }

  &:focus-visible {
    outline: 0;
  }

  &.increment {
    order: 1;
  }
`,
);

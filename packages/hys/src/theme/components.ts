import { Components } from '@mui/material/styles/components';
import { CSSInterpolation } from '@mui/material';
import { Theme } from '@mui/system';

const components: Components = {
  MuiLoadingButton: {
    defaultProps: {
      variant: 'contained',
    },

    styleOverrides: {
      root: () => ({
        borderRadius: '10px',
        textTransform: 'none',
        '& .MuiDataGrid-row:hover': {
          backgroundColor: '#000',
        },
      }),
    },
  },
  MuiButton: {
    defaultProps: {
      variant: 'contained',
      size: 'large',
    },
    styleOverrides: {
      root: ({ ownerState, theme, ...props }: any) => {
        let data: any = {
          borderRadius: '10px',
          textTransform: 'none',
        };

        if (ownerState.noHover) {
          data = { ...data, ':hover': { background: theme.palette.primary.main } };
        }

        if (ownerState.size === 'small') {
          return {
            minWidth: 'inherit',
            height: '1.875rem',
            padding: '5px 12px',
            ...data,
          };
        }
        if (ownerState.size === 'medium') {
          return {
            height: '2.5rem',
            padding: '8px 26px',
            ...data,
          };
        }
        if (ownerState.size === 'large') {
          return {
            height: '3rem',
            padding: '8px 26px',
            ...data,
          };
        }

        return props;
      },
    },
  },
  MuiInputBase: {
    styleOverrides: {
      root: ({ theme }: { theme: Theme | any }): CSSInterpolation => ({
        '>fieldset': {
          borderColor: theme.palette.grey[250],
        },
        '&.Mui-focused>fieldset': {
          borderWidth: '0.125rem !important',
        },
        ':hover:not(.Mui-focused,.Mui-error)>fieldset': {
          borderColor: `${theme.palette.grey[250]} !important`,
        },
      }),

    },
  },
  MuiSelect: {
    styleOverrides: {
      root: ({ ownerState, theme, ...props }): CSSInterpolation => {
        const data: any = {
          borderRadius: '10px',
          textTransform: 'none',
        };
        if (ownerState.size === 'large') {
          return {
            height: '3.5rem',
            ...data,
          };
        }
        if (ownerState.size === 'small') {
          return {
            height: '2.5rem',
            ...data,
          };
        }

        return {
          height: '3.125rem',
          ...data,
        };
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      variant: 'outlined',
      FormHelperTextProps: {
        style: {
          margin: '.125rem 0.875rem',
          marginTop: '0',
        },
      },
    },
    styleOverrides: {
      root: ({ theme, ownerState }: { theme: Theme | any, ownerState: any }): CSSInterpolation => {
        const data = {
          height: '1rem',
          fontSize: '1rem',
          padding: '20px 15px',
          lineHeight: '20px',
        };

        if (ownerState.size === 'large') {
          data.height = '1.25rem';
        }

        return {
          '>.MuiInputBase-root': {
            borderRadius: '10px',
          },
          '& .MuiFormLabel-root': {
            fontSize: data.fontSize,
            lineHeight: data.lineHeight,
          },
          '& .MuiInputBase-input': {
            height: data.height,
            fontSize: data.fontSize,
          },
        };
      },
    },
  },
  MuiCard: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: ({ theme }: { theme: Theme | any }): CSSInterpolation => ({
        boxShadow: 'none',
        borderRadius: '20px',
      }),
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: (): CSSInterpolation => ({
        borderRadius: 0,
      }),
    },

  },
  MuiPaper: {
    styleOverrides: {
      root: (): CSSInterpolation => ({
        boxShadow: '0px 0.125rem .25rem rgba(9, 30, 66, 0.05), 0 .5rem 1rem rgba(9, 30, 66, 0.05)',
        borderRadius: '.25rem',
      }),
    },
  },
  MuiCheckbox: {
    defaultProps: {
      disableRipple: true,
    },
  },
  MuiFormHelperText: {
    styleOverrides: {
      root: ({ theme }: { theme: Theme | any }): CSSInterpolation => ({
        '&.Mui-error': {
          color: theme.palette.common.white,
          margin: 0,
          padding: '.125rem 0.875rem',
          backgroundColor: theme.palette.error.main,
          borderRadius: '0px 0px 0.25rem 0.25rem',
          marginTop: '-0.125rem',
          zIndex: 1,
        },
      }),
    },
  },
  MuiTablePagination: {
    styleOverrides: {
      root: ({ theme }: { theme: Theme | any }): CSSInterpolation => ({
        overflow: 'visible',
      }),
    },
  },
  MuiToolbar: {
    styleOverrides: {
      root: ({ theme }: { theme: Theme | any }): CSSInterpolation => ({
        minHeight: 'inherit !important',
      }),
    },
  },
  MuiLink: {
    defaultProps: {
      underline: 'none',
    },
  },
};

export default components;

import React, { useEffect, useState } from 'react';
import request from 'gac/src/services/request';
import {
  Autocomplete, Box, CircularProgress, Skeleton, TextField,
} from '@mui/material';

export default function Country({
  autocompleteProps,
  inputProps,
}: any) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = {
      static: ['countries'],
    };
    setLoading(true);
    request({
      method: 'GET',
      path: 'static',
      data: params,
    })
      .then(((response) => {
        setOptions(response.data.data.countries);
      }))
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Skeleton/>;
  }

  return (
        <>
            <Autocomplete
                {...autocompleteProps}
                open={open}
                onOpen={() => {
                  setOpen(true);
                }}
                onClose={() => {
                  setOpen(false);
                }}
                isOptionEqualToValue={(option: { id: number; }, v: { id: number; }) => option.id === v.id}
                getOptionLabel={(option: { name: string; }) => `(${option.dial_code}) ${option.name}`}
                options={options}
                loading={loading}
                renderOption={(props, option) => {
                  const { key, ...optionProps } = props;
                  return (
                        <Box
                            key={key}
                            component="li"
                            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                            {...optionProps}
                        >
                            <img
                                loading="lazy"
                                width="20"
                                srcSet={`https://flagcdn.com/w40/${option.iso_code.toLowerCase()}.png 2x`}
                                src={`https://flagcdn.com/w20/${option.iso_code.toLowerCase()}.png`}
                                alt=""
                            />
                            {option.name} ({option.iso_code}) {option.dial_code}
                        </Box>
                  );
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        {...inputProps}
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                                <>
                                    {loading ? <CircularProgress color="inherit" size={20}/> : null}
                                    {params.InputProps.endAdornment}
                                </>
                          ),
                        }}
                        name="password"
                        autoComplete="new-password"
                    />
                )}
            />
        </>
  );
}

import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { Box, TextField } from '@mui/material';
import Grid from '@mui/material/Grid';
import CsBaseSelect from 'gac/src/components/elements/CsSelect/CsBaseSelect';
import React, { useEffect, useState } from 'react';
import { debounce } from '@mui/material/utils';
import Country from 'gac/src/components/elements/Country';

export default function Passenger({
  index, onChange, errors, type, value,
}) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [pnr, setPnr] = useState('');
  const [classType, setClassType] = useState('Business Class');
  const [nameSign, setNameSign] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneCountryCode, setPhoneCountryCode] = useState(null);

  useEffect(() => {
    const debouncedOnChange = debounce(onChange, 300);
    debouncedOnChange({
      firstName,
      lastName,
      pnr,
      classType,
      nameSign,
      phoneNumber,
      phoneCountryCode: phoneCountryCode?.dial_code,
      type,
    });
    return () => {
      debouncedOnChange.clear();
    };
  }, [classType, firstName, lastName, nameSign, phoneNumber, phoneCountryCode, pnr]);

  useEffect(() => {
    setFirstName(value?.firstName);
    setLastName(value?.lastName);
    setPnr(value?.pnr);
    setClassType(value?.classType ?? 'Business Class');
    setNameSign(value?.nameSign);
    setPhoneNumber(value?.phoneNumber);
    // setPhoneCountryCode(value?.phoneCountryCode);
  }, [value]);
  return (
        <Box mb={10}>
            <CsTypography weight={'bold'} size={'small'}>
                Passenger {index + 1}
            </CsTypography>
            <Box mb={2}/>
            <Grid container spacing={8}>
                <Grid md={12} item>
                    <TextField
                        variant="standard"
                        label={<CsTypography>First Name</CsTypography>}
                        color={'secondary'}
                        fullWidth
                        size={'medium'}
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                        }}
                        error={!!errors?.firstName}
                        title={errors?.firstName?.message}
                    />
                </Grid>
                <Grid md={12} item>
                    <TextField
                        variant="standard"
                        label={<CsTypography>Last Name</CsTypography>}
                        color={'secondary'}
                        fullWidth
                        size={'medium'}
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                        }}
                        error={!!errors?.lastName}
                        title={errors?.lastName?.message}
                    />
                </Grid>
                <Grid md={6} item>
                    <TextField
                        variant="standard"
                        label={'PNR'}
                        placeholder={'MXR03Y'}
                        color={'secondary'}
                        fullWidth
                        size={'medium'}
                        inputProps={{ maxLength: 6 }}
                        value={pnr}
                        onChange={(e) => setPnr(e.target.value.toUpperCase())}
                        error={!!errors?.pnr}
                        title={errors?.pnr?.message}
                    />
                </Grid>
                <Grid md={6} item>
                    <CsBaseSelect
                        value={classType}
                        variant="standard"
                        options={[
                          {
                            label: <CsTypography>First Class</CsTypography>,
                            value: 'First Class',
                          },
                          {
                            label: <CsTypography>Business Class</CsTypography>,
                            value: 'Business Class',
                          },
                          {
                            label: <CsTypography>Economy Class</CsTypography>,
                            value: 'Economy Class',
                          },
                        ]}
                        onChange={(e) => {
                          setClassType(e.target.value);
                        }}
                        error={!!errors?.classType}
                        title={errors?.classType?.message}
                    />
                </Grid>

                <Grid md={12} item>
                    <TextField
                        variant="standard"
                        label={<CsTypography>Name Sign</CsTypography>}
                        color={'secondary'}
                        fullWidth
                        size={'medium'}
                        value={nameSign}
                        onChange={(e) => {
                          setNameSign(e.target.value);
                        }}
                        error={!!errors?.nameSign}
                        title={errors?.nameSign?.message}
                    />
                </Grid>
                {type === 'adult'
                  ? <>
                        <Grid md={4} item>
                            <Country
                                autocompleteProps={{
                                  defaultValue: phoneCountryCode,
                                  onChange: (even, values) => setPhoneCountryCode(values),
                                }}
                                inputProps={{
                                  size: 'medium',
                                  variant: 'standard',
                                  label: <CsTypography>Phone Country Code</CsTypography>,
                                }}
                                error={!!errors?.phoneCountryCode}
                                title={errors?.phoneCountryCode?.message}
                            />
                        </Grid>
                        <Grid md={8} item>
                            <TextField
                                variant="standard"
                                label={<CsTypography>Phone Number</CsTypography>}
                                placeholder={'1234567890'}
                                color={'secondary'}
                                fullWidth
                                size={'medium'}
                                value={phoneNumber}
                                onChange={(e) => {
                                  setPhoneNumber(e.target.value);
                                }}
                                error={!!errors?.phoneNumber}
                                title={errors?.phoneNumber?.message}
                            />
                        </Grid>
                    </> : null}
            </Grid>
        </Box>
  );
}

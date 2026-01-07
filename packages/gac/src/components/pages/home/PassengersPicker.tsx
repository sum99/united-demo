import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import Popper from '@mui/material/Popper';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import { Box } from '@/theme/proxy/material';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import GButton from 'gac/src/components/elements/GButton/GButton';
import Grid from '@mui/material/Grid';
import GNumberInput from 'gac/src/components/elements/GNumberInput/GNumberInput';
import { styled } from '@/theme/proxy/style';
import { Theme } from '@mui/system';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Alert } from '@mui/material';

const BoxStyled = styled(Box)(({ theme }: { theme: Theme }) => ({
  '& button': {
    borderColor: theme.palette.grey[400],
  },
}));

export default function PassengersPicker({
  onChange, adult, child, infant, bags, main, label, ...props
}: any) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [formData, setFormData] = useState({
    adult: 1, child: 0, infant: 0, bags: 1,
  });

  const [error, setError] = useState(false);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };
  const handlePassengerChange = (type: string, count: number) => {
    if (type === 'adult') {
      const total = count + formData.child;
      if (total > 9) {
        setError(true);
        return null;
      }
      setError(false);
    }

    if (type === 'child') {
      const total = count + formData.adult;
      if (total > 9) {
        setError(true);
        return null;
      }
      setError(false);
    }

    setFormData({
      ...formData,
      [type]: count || 0,
    });
  };

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    setFormData({
      adult, child, infant, bags,
    });
  }, [adult, child, infant, bags]);

  useEffect(() => {
    if (!open) {
      onChange(formData);
    }
  }, [open]);
  return (
        <>
            <BoxStyled width={'100%'} {...props}>
                <Box width={'100%'} ref={anchorRef}>
                    <GButton color={'secondary'} fullWidth variant={'outlined'} onClick={handleToggle}
                             endIcon={<KeyboardArrowDownIcon color={'primary'}/>}>
                        <CsTypography color={'primary'}>{formData[main]} <CsTypography
                            color={'primary'}>{label}</CsTypography></CsTypography>
                    </GButton>
                </Box>
            </BoxStyled>
            <Popper
                open={open}
                anchorEl={anchorRef.current}
                role={undefined}
                placement="top"
                transition
                disablePortal
                sx={{ zIndex: 100 }}
            >
                {({
                  TransitionProps,
                  placement,
                }) => (
                    <>
                        <Grow
                            {...TransitionProps}
                            timeout={500}
                        >
                            <Paper sx={{ borderRadius: '20px' }}>
                                <ClickAwayListener onClickAway={handleClose}>
                                    <Box p={8} width={'390px'} textAlign={'left'}>
                                        <CsTypography weight={'bold'} size={'small'}>Choose Passengers</CsTypography>
                                        <Box mb={5}/>
                                        <Grid container spacing={2}>
                                            <Grid item md={6} mt={1}>
                                                <CsTypography weight={'bold'} size={'verySmall'}>adult</CsTypography>
                                                <CsTypography
                                                    color={'grey'} weight={'bold'} size={'tinyText'} translate={true}>(12
                                                    years+ 1)</CsTypography>
                                            </Grid>
                                            <Grid item md={6}>
                                                <GNumberInput
                                                    value={formData.adult}
                                                    min={1}
                                                    max={9}
                                                    onChange={(e, num) => handlePassengerChange('adult', num)}/>
                                            </Grid>

                                            <Grid item md={6} mt={1}>
                                                <CsTypography weight={'bold'} size={'verySmall'}>child</CsTypography>
                                                <CsTypography
                                                    color={'grey'} weight={'bold'} size={'tinyText'} translate={true}>(2
                                                    -
                                                    12 years)</CsTypography>
                                            </Grid>
                                            <Grid item md={6}>
                                                <GNumberInput
                                                    value={formData.child}
                                                    min={0} max={9} defaultValue={0}
                                                    onChange={(e, num) => handlePassengerChange('child', num)}/>
                                            </Grid>

                                            <Grid item md={6} mt={1}>
                                                <CsTypography weight={'bold'} size={'verySmall'}>infant</CsTypography> (<CsTypography
                                                color={'grey'} weight={'bold'}  translate={true} variable={{ value: '2 years' }}
                                                size={'tinyText'}>passenger.below </CsTypography>)
                                            </Grid>
                                            <Grid item md={6}>
                                                <GNumberInput
                                                    value={formData.infant} min={0} max={50} defaultValue={0}
                                                    onChange={(e, num) => handlePassengerChange('infant', num)}/>
                                            </Grid>

                                            <Grid item md={6} mt={1}>
                                                <CsTypography weight={'bold'} size={'verySmall'}>bags</CsTypography>
                                            </Grid>
                                            <Grid item md={6}>
                                                <GNumberInput
                                                    value={formData.bags} min={0} max={10} defaultValue={0}
                                                    onChange={(e, num) => handlePassengerChange('bags', num)}/>
                                            </Grid>

                                        </Grid>
                                        {error && <Alert color='error' icon={<></>} sx={{ mt: 5 }}>
                                            <CsTypography size={'tinyText'}>
                                                Please contact GAC service desk to get a comprehensive special quotation
                                                for groups above 9
                                                passengers. You can <a
                                                href='mailto:customerservices@globalairportconcierge.com'>email</a> or
                                                call us on UK: +44 8000
                                                124 007 US: +1 866 662 4952
                                            </CsTypography>
                                        </Alert>}
                                    </Box>
                                </ClickAwayListener>
                            </Paper>
                        </Grow>
                    </>
                )}
            </Popper>
        </>
  );
}

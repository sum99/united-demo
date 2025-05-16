import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { MenuItem } from '@mui/material';
import { Box } from '@/theme/proxy/material';
import Image from 'next/image';
import Popper from '@mui/material/Popper';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import MenuList from '@mui/material/MenuList';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { getCountryCurrency, getCurrencies, getUserCountry } from '@/services/helper';
import { CurrencyType } from '@/types/rate';

export default function CurrencySwitcher(props: any) {
  const [currentCurrency, setCurrentCurrency] = useState<string>(process?.env?.NEXT_PUBLIC_CLIENT === 'CN' ? 'CNY' : 'USD');
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [currencies, setCurrencies] = useState([]);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = () => {
    setOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  const handleCurrencyChange = (newCurrency: any) => {
    setCurrentCurrency(newCurrency.code);
    setOpen(false);
  };

  useEffect(() => {
    getCurrencies().then((data) => {
      setCurrencies(data);
    });
    getUserCountry().then((a) => {
      setCurrentCurrency(getCountryCurrency(a?.country)?.id ?? (process?.env?.NEXT_PUBLIC_CLIENT === 'CN' ? 'CNY' : 'USD'));
    });
  }, []);

  useEffect(() => {
    if (props.onChange && currencies.length) {
      props.onChange(currencies.find((currency: CurrencyType) => currency.code === currentCurrency));
    }
  }, [currencies, currentCurrency]);

  return (
        <Box height={'1rem'} {...props}>
            <>
                {currentCurrency ? <Box onClick={handleToggle} ref={anchorRef} sx={{ cursor: 'pointer' }}>
                    <Box sx={{ display: 'flex', mt: 2 }}>
                        <Image
                            src={`/currency/${currentCurrency.toLowerCase()}.svg`}
                            alt="Currency"
                            width={30}
                            height={30}
                            style={{ borderRadius: '10px' }}
                        />
                        <CsTypography style={{ padding: 6 }} color={'white.main'}
                                      textTransform={'uppercase'}>{currentCurrency}</CsTypography>

                    </Box>
                </Box> : null}
                <Popper
                    open={open}
                    anchorEl={anchorRef.current}
                    role={undefined}
                    transition
                    disablePortal
                    sx={{ zIndex: '10' }}
                >
                    {({
                      TransitionProps,
                      placement,
                    }) => (
                        <Grow
                            {...TransitionProps}
                            style={{
                              transformOrigin:
                                    placement === 'bottom-start' ? 'left top' : 'left top',
                            }}
                        >
                            <Paper>
                                <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList
                                        autoFocusItem={open}
                                        onKeyDown={handleListKeyDown}
                                    >

                                        {currencies.map((option) => (
                                            <MenuItem
                                                key={option.code}
                                                selected={option.code === currentCurrency}
                                                onClick={() => handleCurrencyChange(option)}
                                            >
                                                <Box mr={1}>
                                                    <Image
                                                        src={`/currency/${option.code.toLowerCase()}.svg`}
                                                        alt="Currency"
                                                        width={25}
                                                        height={25}
                                                    /></Box>{option.code}
                                            </MenuItem>
                                        ))}
                                    </MenuList>
                                </ClickAwayListener>
                            </Paper>
                        </Grow>
                    )}
                </Popper>
            </>
        </Box>
  );
}

import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import { useLanguageChange } from '@/contexts/LocalizationContext/LocalizationContext';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuList from '@mui/material/MenuList';
import Stack from '@mui/material/Stack';
import Image from 'next/image';
import { Box } from '@/theme/proxy/material';

const options = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'pt', name: 'Português' },
  { code: 'ja', name: '日本語' },
  { code: 'mr', name: 'मराठी' },
  { code: 'ar', name: 'العربية' },
  { code: 'zh-cn', name: '简体中文' },
  { code: 'ru', name: 'Русский' },
];

export default function CsLocalization() {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const { changeLanguage, selectedLanguage } = useLanguageChange();

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOnSelect = (option: any) => {
    changeLanguage(option.code);
    handleClose();
    window.location.reload();
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  const prevOpen = React.useRef(open);
  useEffect(() => {
    if (prevOpen.current && !open) {
      anchorRef.current?.focus();
    }

    prevOpen.current = open;
  }, [open]);

  return (
        <Stack direction="row" spacing={2} height={'3rem'}>
            <div>
                {selectedLanguage ? <Box onClick={handleToggle} ref={anchorRef} sx={{ cursor: 'pointer' }}>
                    <Image
                        style={{ margin: '10px 0px' }}
                        src={`/languages/${selectedLanguage?.toLowerCase()}.svg`}
                        alt="Language"
                        width={30}
                        height={30}
                    />
                </Box> : null}
                <Popper
                    open={open}
                    anchorEl={anchorRef.current}
                    role={undefined}
                    placement="top-end"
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

                                        {options.map((option) => (
                                            <MenuItem
                                                key={option.code}
                                                selected={option.code === selectedLanguage}
                                                onClick={() => handleOnSelect(option)}
                                            >
                                                <Box mr={1}>
                                                    <Image
                                                        src={`/languages/${option.code}.svg`}
                                                        alt="Language"
                                                        width={25}
                                                        height={25}
                                                    /></Box>{option.name}
                                            </MenuItem>
                                        ))}
                                    </MenuList>
                                </ClickAwayListener>
                            </Paper>
                        </Grow>
                    )}
                </Popper>
            </div>
        </Stack>
  );
}

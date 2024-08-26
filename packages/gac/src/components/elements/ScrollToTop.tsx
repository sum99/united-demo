import React, { useState, useEffect } from 'react';
import IconButton from '@mui/material/IconButton';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useTheme } from '@mui/material/styles';

const ScrollToTop = () => {
  const [showButton, setShowButton] = useState(false);
  const theme = useTheme();

  const handleScroll = () => {
    if (window.scrollY > 200) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    showButton && (
            <IconButton
                size='large'
                onClick={scrollToTop}
                style={{
                  position: 'fixed',
                  bottom: '20px',
                  right: '20px',
                  backgroundColor: theme.palette.primary.dark,
                  border: 'solid 1px #ccc',
                  color: 'white',
                  zIndex: '300',
                }}
            >
                <KeyboardArrowUpIcon />
            </IconButton>
    )
  );
};

export default ScrollToTop;

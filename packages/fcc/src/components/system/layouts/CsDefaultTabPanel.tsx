'use client';

import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import { Box } from '@mui/material';
import React from 'react';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
    onTabChange?: (tabId: number) => void;
}

export default function CsDefaultTabPanel(props: TabPanelProps) {
  const {
    children, value, index, ...other
  } = props;

  return (
        <Box
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box>
                    <CsTypography>{children}</CsTypography>
                </Box>
            )}
        </Box>
  );
}

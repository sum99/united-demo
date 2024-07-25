'use client';

import React from 'react';
import CsTitleBar from 'gac/src/components/elements/AppBar/CsTitleBar/CsTitleBar';
import { Box } from '@/theme/proxy/material';
import { TabItem } from '@/types/datatable/tab-item';

interface CsDefaultLayoutProps {
    items: TabItem[];
    title: string;
    children: React.ReactNode;
    onTabChange?: (tabId: number) => void;
}

export default function CsDefaultLayout({
  children,
  items,
  title,
  onTabChange,
}: CsDefaultLayoutProps) {
  return (
        <>
            <CsTitleBar title={title} items={items} onTabChange={onTabChange}/>
            <Box px={20}>
                {children}
            </Box>
        </>
  );
}

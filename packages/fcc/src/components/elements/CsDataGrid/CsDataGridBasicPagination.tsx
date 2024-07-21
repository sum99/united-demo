import { PaginationItem, TablePaginationProps } from '@mui/material';
import { gridPageCountSelector, useGridApiContext, useGridSelector } from '@mui/x-data-grid';
import { Box } from '@mui/system';
import MuiPagination, { PaginationRenderItemParams } from '@mui/material/Pagination';
import CsBaseSelect from 'gac/src/components/elements/CsSelect/CsBaseSelect';
import * as React from 'react';
import NavigateNext from '@mui/icons-material/NavigateNext';
import NavigateBefore from '@mui/icons-material/NavigateBefore';

interface CsDataGridBasicPaginationProps extends Pick<TablePaginationProps, 'page' | 'onPageChange' | 'className'> {
    onPerPageChange?: (perPage: number) => void;
}

function Next() {
  return <>Next <NavigateNext/></>;
}

function Previous() {
  return <><NavigateBefore/> Prev</>;
}

function CsDataGridBasicPagination({
  page,
  onPageChange,
  onPerPageChange,
  className,
}: CsDataGridBasicPaginationProps) {
  const apiRef = useGridApiContext();
  const pageCount = useGridSelector<any, number>(apiRef, gridPageCountSelector);

  return (
        <Box
            p={4}
            px={20}
            position={'fixed'}
            bottom={0}
            left={0}
            width={'100%'}
            height={'64px'}
            textAlign={'center'}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              bgcolor: 'common.white',
            }}
        >
            <Box width={'50vh'}/>
            <MuiPagination
                shape="rounded"
                className={className}
                count={pageCount}
                page={page + 1}
                onChange={(event: React.ChangeEvent<unknown>, newPage: number) => {
                  onPageChange(event as any, newPage - 1);
                }}
                renderItem={(item: PaginationRenderItemParams) => (
                    <PaginationItem
                        slots={{
                          previous: Previous,
                          next: Next,
                        }}
                        {...item}
                    />
                )}
            />
            <Box
                width={'50vh'}
                onClick={() => onPerPageChange?.(9)}
                sx={{
                  display: 'flex',
                  flexDirection: 'row-reverse',
                }}
            >
                <Box>
                    Showing
                    <Box sx={{ verticalAlign: 'middle' }} display={'inline'} mx={3}>
                        <CsBaseSelect size={'small'} fullWidth={false} options={[
                          {
                            label: '5',
                            value: '5',
                          },
                          {
                            label: '10',
                            value: '10',
                          },
                        ]}/>
                    </Box>
                    out of 100
                </Box>
            </Box>
        </Box>
  );
}

export default CsDataGridBasicPagination;

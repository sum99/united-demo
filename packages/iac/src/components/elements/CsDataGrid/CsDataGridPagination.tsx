import { GridPagination } from '@mui/x-data-grid';
import * as React from 'react';
import { useCallback } from 'react';
import CsDataGridBasicPagination from 'gac/src/components/elements/CsDataGrid/CsDataGridBasicPagination';

export default function CsDataGridPagination(props: any) {
  const ActionsComponent = useCallback((paginationProps: any) => <CsDataGridBasicPagination
        {...paginationProps}
        meta={props.meta}
        onPerPageChange={props.onPerPageChange}/>, [props.meta, props.onPerPageChange]);

  return <GridPagination
        ActionsComponent={ActionsComponent}
        {...props}
        labelDisplayedRows={() => null}
    />;
}

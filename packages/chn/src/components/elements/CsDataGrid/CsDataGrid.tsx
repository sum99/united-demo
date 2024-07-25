import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { useForm } from 'react-hook-form';
import CsBaseCheckbox from 'gac/src/components/elements/CsCheckbox/CsBaseCheckbox';
import { Box } from '@mui/system';
import Paper from '@mui/material/Paper';
import CsSelect from 'gac/src/components/elements/CsSelect/CsSelect';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import querystring from 'qs';
import { debounce } from '@mui/material/utils';
import { Search } from '@/theme/proxy/icons';
import CsDataGridPagination from 'gac/src/components/elements/CsDataGrid/CsDataGridPagination';
import GTextField from 'gac/src/components/elements/GTextField/GTextField';
import { Column } from '@/types/datatable/column';
import { Row } from '@/types/datatable/row';
import { Filter } from '@/types/datatable/filter';

interface CsDataGridProps {
    filters: Filter[];
    columns: Column[];
    rows: Row[];
}

export default function CsDataGrid(props: CsDataGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState({ a: 'aa' });

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm();
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 2,
  });

  const onSubmit = useCallback(async (formData: any) => {
    const queryString = querystring.stringify(formData, { indices: false });
    const params = new URLSearchParams(searchParams as any);
    const query = querystring.stringify({ ...querystring.parse(params.toString()), ...querystring.parse(queryString) });

    router.replace(`${pathname}?${query}`);
  }, [pathname, router, searchParams]);

  const handlePerPageChange = (a: any) => {
  };

  const Footer = useCallback((footerProps: any) => <CsDataGridPagination
        {...footerProps}
        meta={meta}
        onPerPageChange={handlePerPageChange}
    />, [meta]);

  const debouncedMyFunction = debounce(handleSubmit(onSubmit), 400);

  useEffect(() => {
    const subscription = watch((formData: any, field: any) => {
      if (field.name === 'q') {
        debouncedMyFunction(formData)
          .then(() => {
          });
      } else {
        handleSubmit(onSubmit)();
      }
    });
    return () => subscription.unsubscribe();
  }, [debouncedMyFunction, handleSubmit, onSubmit, watch]);

  return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Paper>
                <Box p={4} pb={0} sx={{ display: 'flex' }}>
                    <Box sx={{ flexGrow: 1 }} mr={2}>
                        <GTextField
                            InputProps={{
                              endAdornment: <Search color={'disabled'}/>,
                            }}
                            control={control}
                            fullWidth
                            placeholder={'Search...'}
                            {...register('q')}
                        />
                    </Box>

                    <Box mr={2}/>

                    {props.filters.map((filter) => (
                        <Box mr={1} key={filter.name}>
                            <CsSelect
                                key={filter.name}
                                multiple={filter.multiple}
                                fullWidth={false}
                                {...register(filter.name)}
                                control={control}
                                placeholder={filter.placeholder}
                                options={filter.options}
                            />
                        </Box>
                    ))}
                </Box>
                <DataGrid
                    keepNonExistentRowsSelected
                    paginationModel={paginationModel}
                    pageSizeOptions={[2]}
                    paginationMode="server"
                    rowCount={100}
                    onPaginationModelChange={setPaginationModel}
                    loading={loading}
                    sx={{
                      bgcolor: '#fff',
                      boxShadow: 0,
                      border: 'none',
                    }}
                    checkboxSelection
                    slots={{
                      baseCheckbox: CsBaseCheckbox,
                      footer: Footer,
                    }}
                    columns={props.columns}
                    rows={props.rows}
                />
            </Paper>
        </form>
  );
}

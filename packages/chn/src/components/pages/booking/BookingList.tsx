import * as React from 'react';
import {useEffect, useState} from 'react';
import CsTypography from 'gac/src/components/elements/CsTypography/CsTypography';
import {
    Box, Card, CardContent, CircularProgress, Grid, Pagination,
} from '@mui/material';
import request from 'gac/src/services/request';

const columns = [
    {
        field: 'refNo',
        headerName: 'Booking Number',
        width: 200,
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 130,
    },
    {
        field: 'booker',
        headerName: 'Booker Name',
        width: 150,
        valueGetter: (params) => params.forename,
    },
    {
        field: 'journey',
        headerName: 'Flight',
        width: 180,
        valueGetter: (params) => `${params.flight}: ${params.stops.departure.airport.iata}=>${params.stops.arrival.airport.iata}`,
    },
    {
        field: 'billing',
        headerName: 'Grand Total',
        width: 130,
        valueGetter: (params) => params.grandTotal,
    },
];

export default function BookingList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10); // Adjust the limit as per your requirement
    const [totalPages, setTotalPages] = useState(0);

    const fetchData = () => {
        const params = {
            query: JSON.stringify({q: ''}),
            limit,
            page,
            sort: 'desc',
        };

        request({
            path: 'booker/bookings',
            data: params,
            method: 'GET',
        })
            .then((response) => {
                setTasks(response.data.data);
                setTotalPages(response.data.pagination.total_count);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchData();
    }, [page]);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    return (
        <div style={{width: '100%'}}>

            <CsTypography size={'large'} weight={'semiBold'} color={'primary.main'}>Booking LIst</CsTypography>
            <Box mb={5}/>

            <div>
                {loading ? <CircularProgress/> : null}

                <>
                    <CsTypography size={'small'} weight={'bold'}>
                        You have {totalPages} Bookings
                    </CsTypography>
                    <Grid container spacing={5} my={4}>
                        {tasks.map((task) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={task.id}>
                                <Card sx={{boxShadow: '0px 0px 15px 0px rgba(8, 76, 97, 0.2)'}}>
                                    <CardContent>
                                        <CsTypography variant="h6">{task.refNo}</CsTypography>
                                        <CsTypography variant="body2">Status: {task.status}</CsTypography>
                                        <CsTypography
                                            variant="body2" translate={false}>Flights: {task.journey.flight} | {task.journey.stops.departure.airport.iata} => {task.journey.stops.arrival.airport.iata}</CsTypography>
                                        <CsTypography variant="body2">Grand
                                            Total: {task.billing.grandTotal} {task.currency.code}</CsTypography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                    <Pagination count={totalPages} page={page} onChange={handlePageChange}/>
                </>

            </div>
        </div>
    );
}

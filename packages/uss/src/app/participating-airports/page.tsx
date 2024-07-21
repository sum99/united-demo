'use client';

import React from 'react';
import Footer from 'gac/src/components/pages/home/Footer';
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
} from '@mui/material';
import Header from '@/components/elements/AppBar/CsAppBar';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import { tableCellClasses } from '@mui/material/TableCell';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

export default function Booking() {
  return <>
        <Box>
            <Box>
                <Header/>
                <Box mb={20}/>
            </Box>
        </Box>
        <Box sx={{
          padding: '0 10% 0 10%',
          position: 'relative',
        }}>
            <div>
                <div>
                    <div>
                        <div>
                            <div>
                                <div style={{ width: '100%', overflow: 'hidden', height: 500 }}>
                                    <iframe
                                        src="https://www.google.com/maps/d/embed?mid=1rWtdoRVx-YKS1Lk7V6Dq7I5f7k0g-ac&ehbc=2E312F"
                                        width="100%"
                                        height={600}
                                        style={{ border: 0, marginTop: '-150px' }}
                                    ></iframe>
                                </div>
                                {' '}
                            </div>
                        </div>
                    </div>
                </div>
                <Grid container spacing={5}>
                    <Grid item md={4}>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <StyledTableRow>
                                        <StyledTableCell>Country</StyledTableCell>
                                        <StyledTableCell>Airport</StyledTableCell>
                                        <StyledTableCell>Airport Code</StyledTableCell>
                                    </StyledTableRow>
                                </TableHead>
                                <TableBody>
                                    <StyledTableRow>
                                        <StyledTableCell>United States</StyledTableCell>
                                        <StyledTableCell>Newark Liberty International Airport</StyledTableCell>
                                        <StyledTableCell>EWR</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>United Kingdom</StyledTableCell>
                                        <StyledTableCell>London Heathrow Airport</StyledTableCell>
                                        <StyledTableCell>LHR</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>United States</StyledTableCell>
                                        <StyledTableCell>Dulles International Airport</StyledTableCell>
                                        <StyledTableCell>IAD</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>United States</StyledTableCell>
                                        <StyledTableCell>Los Angeles International Airport</StyledTableCell>
                                        <StyledTableCell>LAX</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>United States</StyledTableCell>
                                        <StyledTableCell>O’Hare International Airport</StyledTableCell>
                                        <StyledTableCell>ORD</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>United States</StyledTableCell>
                                        <StyledTableCell>LaGuardia Airport</StyledTableCell>
                                        <StyledTableCell>LGA</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>China</StyledTableCell>
                                        <StyledTableCell>Hong Kong International Airport</StyledTableCell>
                                        <StyledTableCell>HKG</StyledTableCell>
                                    </StyledTableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                    <Grid item md={4}>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <StyledTableRow>
                                        <StyledTableCell>Country</StyledTableCell>
                                        <StyledTableCell>Airport</StyledTableCell>
                                        <StyledTableCell>Airport Code</StyledTableCell>
                                    </StyledTableRow>
                                </TableHead>
                                <TableBody>
                                    <StyledTableRow>
                                        <StyledTableCell>Israel</StyledTableCell>
                                        <StyledTableCell>Ben Gurion International Airport</StyledTableCell>
                                        <StyledTableCell>TLV</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>United States</StyledTableCell>
                                        <StyledTableCell>San Francisco International Airport</StyledTableCell>
                                        <StyledTableCell>SFO</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>United States</StyledTableCell>
                                        <StyledTableCell>George Bush Intercontinental Airport</StyledTableCell>
                                        <StyledTableCell>IAH</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>France</StyledTableCell>
                                        <StyledTableCell>Paris-Charles De Gaulle</StyledTableCell>
                                        <StyledTableCell>CDG</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Germany</StyledTableCell>
                                        <StyledTableCell>Frankfurt Airport</StyledTableCell>
                                        <StyledTableCell>FRA</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Australia</StyledTableCell>
                                        <StyledTableCell>Sydney Airport</StyledTableCell>
                                        <StyledTableCell>SYD</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Italy</StyledTableCell>
                                        <StyledTableCell>Leonardo Da Vinci International Airport</StyledTableCell>
                                        <StyledTableCell>FCO</StyledTableCell>
                                    </StyledTableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                    <Grid item md={4}>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <StyledTableRow>
                                        <StyledTableCell>Country</StyledTableCell>
                                        <StyledTableCell>Airport</StyledTableCell>
                                        <StyledTableCell>Airport Code</StyledTableCell>
                                    </StyledTableRow>
                                </TableHead>
                                <TableBody>
                                    <StyledTableRow>
                                        <StyledTableCell>Germany</StyledTableCell>
                                        <StyledTableCell>Munich International Airport</StyledTableCell>
                                        <StyledTableCell>MUC</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Netherlands</StyledTableCell>
                                        <StyledTableCell>Amsterdam Airport Schiphol</StyledTableCell>
                                        <StyledTableCell>AMS</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Italy</StyledTableCell>
                                        <StyledTableCell>Malpensa Airport</StyledTableCell>
                                        <StyledTableCell>MXP</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Germany</StyledTableCell>
                                        <StyledTableCell>Berlin-Tegel Airport</StyledTableCell>
                                        <StyledTableCell>TXL</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Canada</StyledTableCell>
                                        <StyledTableCell>Toronto Pearson International Airport</StyledTableCell>
                                        <StyledTableCell>YYZ</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>China</StyledTableCell>
                                        <StyledTableCell>Beijing Capital International Airport</StyledTableCell>
                                        <StyledTableCell>PEK</StyledTableCell>
                                    </StyledTableRow>
                                    <StyledTableRow>
                                        <StyledTableCell>Australia</StyledTableCell>
                                        <StyledTableCell>Melbourne Airport</StyledTableCell>
                                        <StyledTableCell>MEL</StyledTableCell>
                                    </StyledTableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                </Grid>
            </div>

        </Box>

        <Footer mt={30}/>
    </>;
}

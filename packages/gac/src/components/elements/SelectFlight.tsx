import * as React from 'react';
import { forwardRef, useImperativeHandle } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import {
  Avatar, Box, Chip, ListItem, ListItemButton, ListItemText, Typography,
} from '@mui/material';
import List from '@mui/material/List';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import moment from 'moment/moment';

const Transition = React.forwardRef((
  props: TransitionProps & {
        children: React.ReactElement<any, any>;
    },
  ref: React.Ref<unknown>,
) => <Slide direction="up" ref={ref} {...props} />);

function SelectFlight({ onClose }: any, ref: React.Ref<unknown> | undefined) {
  const [open, setOpen] = React.useState(false);
  const [flights, setFlights] = React.useState([]);

  const handleClose = () => {
    setOpen(false);
  };
  const handleSelect = (flight: any) => {
    setOpen(false);
    onClose(flight);
  };

  useImperativeHandle(ref, () => ({
    open(flights): any {
      setOpen(true);
      setFlights(flights);
    },
  }));

  return (
        <Dialog
            open={open}
            TransitionComponent={Transition}
            keepMounted
            onClose={handleClose}
            maxWidth={'sm'}
            fullWidth

        >
            <DialogTitle>This flight has multiple stops</DialogTitle>
            <DialogContent>
                <List sx={{ pt: 0 }}>
                    {flights.map((flight, index) => (
                        <ListItem disableGutters key={index}>
                            <ListItemButton onClick={() => handleSelect(flight)}>
                                <ListItemAvatar>
                                    <Avatar>
                                        {index + 1}
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText primary={<Box>
                                    From <Chip label={flight.departureAirport.iata}
                                               size={'small'}></Chip> on <Typography variant={'caption'}
                                                                                     fontWeight={'600'}>{moment.utc(flight.departureDate).format('LLL')}</Typography> at
                                    terminal <Typography variant={'caption'}
                                                         fontWeight={'600'}>{flight.departureTerminal} </Typography>

                                    <Box/>
                                    To <Chip label={flight.arrivalAirport.iata} size={'small'}></Chip> on <Typography
                                    variant={'caption'}
                                    fontWeight={'600'}>{moment.utc(flight.arrivalDate).format('LLL')}</Typography> at
                                    terminal <Typography variant={'caption'}
                                                         fontWeight={'600'}>{flight.arrivalTerminal} </Typography>

                                </Box>}/>
                            </ListItemButton>
                        </ListItem>
                    ))}

                </List>
            </DialogContent>
        </Dialog>
  );
}

export default forwardRef(SelectFlight);

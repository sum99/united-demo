import * as React from 'react';
import { forwardRef, useImperativeHandle, useState } from 'react';
import Button from '@mui/material/Button';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Dialog from '@mui/material/Dialog';
import GButton from 'gac/src/components/elements/GButton/GButton';

function ConfirmDialog({ children, handleClose }: any, ref: React.Ref<unknown> | undefined) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});

  useImperativeHandle(ref, () => ({
    handleOpen(confirmData: any): any {
      setOpen(true);
      setData(confirmData);
      return confirmData;
    },
  }));

  const handleCloseDialog = (type) => {
    setOpen(false);
    handleClose(type, data);
  };

  return (
        <Dialog
            sx={{ '& .MuiDialog-paper': { width: '80%', maxHeight: 435 } }}
            maxWidth="xs"
            open={open}
            onClose={() => handleCloseDialog('close')}
        >
            <DialogTitle>Phone Ringtone</DialogTitle>
            <DialogContent dividers>
                {children}
            </DialogContent>
            <DialogActions>
                <GButton autoFocus onClick={() => handleCloseDialog('cancel')}>
                    Cancel
                </GButton>
                <GButton onClick={() => handleCloseDialog('ok')}>Ok</GButton>
            </DialogActions>
        </Dialog>
  );
}

export default forwardRef(ConfirmDialog);

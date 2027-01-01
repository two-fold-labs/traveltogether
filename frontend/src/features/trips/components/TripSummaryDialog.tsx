import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Icon } from '@/components/ui/Icon';
import { formatDateTime } from '@/lib/formatDate';

import { type Trip } from '../types';
import TripInviteShare from './TripInviteShare';

interface TripSummaryDialogProps {
  open: boolean;
  trip: Trip | null;
  onDone: () => void;
}

const TripSummaryDialog = ({ open, trip, onDone }: TripSummaryDialogProps) => {
  if (!trip) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onClose={(_event, reason) => {
        // The code is also on the trip page, but this is the moment to share
        // it, so a stray backdrop click shouldn't dismiss it. Escape, Close
        // and Done still do
        if (reason !== 'backdropClick') {
          onDone();
        }
      }}
      fullWidth
      maxWidth="sm"
      aria-labelledby="trip-summary-dialog-title"
    >
      <Stack className="overflow-hidden">
        <Stack
          spacing={1}
          className="bg-linear-to-r from-brand-600 to-brand-800 p-4 text-primary-foreground"
        >
          <Stack direction="row" className="items-center justify-between">
            <Typography variant="overline" color="inherit">
              Trip saved
            </Typography>
            <IconButton
              aria-label="Close"
              onClick={onDone}
              size="small"
              className="text-primary-foreground"
            >
              <Icon name="xmark" />
            </IconButton>
          </Stack>
          <Typography
            id="trip-summary-dialog-title"
            variant="h3"
            component="h2"
            color="inherit"
          >
            {trip.name}
          </Typography>
          <Typography variant="body2" className="text-brand-100">
            {formatDateTime(trip.arriveBy)}
          </Typography>
        </Stack>

        <Stack spacing={3} className="p-4">
          <Typography>{trip.destination.name}</Typography>

          <TripInviteShare trip={trip}>
            <Button
              variant="contained"
              fullWidth
              className="h-12 rounded-2xl"
              onClick={onDone}
            >
              Done
            </Button>
          </TripInviteShare>
        </Stack>
      </Stack>
    </Dialog>
  );
};

export default TripSummaryDialog;

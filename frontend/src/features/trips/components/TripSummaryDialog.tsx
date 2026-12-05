import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Icon } from '@/components/ui/Icon';
import { formatDateTime } from '@/lib/formatDate';
import { joinTripPath } from '@/lib/routes';

import { useShareFeedback } from '../hooks/useShareFeedback';
import { type Trip } from '../types';

interface TripSummaryDialogProps {
  open: boolean;
  trip: Trip | null;
  onDone: () => void;
}

const inviteUrl = (tripId: string) =>
  `${window.location.origin}${joinTripPath(tripId)}`;

const TripSummaryDialog = ({ open, trip, onDone }: TripSummaryDialogProps) => {
  const {
    copyCode,
    shareLink,
    codeLabel,
    linkLabel,
    codeSucceeded,
    linkSucceeded,
  } = useShareFeedback();

  if (!trip) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onClose={(_event, reason) => {
        // This is the only place the new trip's code is shown, so a stray
        // backdrop click shouldn't dismiss it. Escape, Close and Done still do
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
            {formatDateTime(trip.arriveBy) || 'No arrival time'}
          </Typography>
        </Stack>

        <Stack spacing={3} className="p-4">
          <Typography>{trip.destination.name}</Typography>

          <Stack direction="row" spacing={2} className="items-center">
            <Stack spacing={0.5} className="min-w-0 flex-1">
              <Typography variant="overline" color="text.secondary">
                Trip code
              </Typography>
              <Typography variant="h3" component="p" className="tracking-wide">
                {trip.tripId}
              </Typography>
            </Stack>
            <Button
              variant="subtle"
              startIcon={<Icon name={codeSucceeded ? 'check' : 'copy'} />}
              onClick={() => void copyCode(trip.tripId)}
              className="shrink-0"
            >
              {codeLabel ?? 'Copy code'}
            </Button>
          </Stack>

          <Typography variant="body2" color="text.secondary">
            Share this code, or send the join link so friends can open the
            invite.
          </Typography>

          <Stack direction="row" spacing={2}>
            <Button
              variant="subtle"
              fullWidth
              className="h-12 rounded-2xl"
              startIcon={<Icon name={linkSucceeded ? 'check' : 'shareNodes'} />}
              onClick={() =>
                void shareLink({
                  title: trip.name,
                  url: inviteUrl(trip.tripId),
                })
              }
            >
              {linkLabel ?? 'Share link'}
            </Button>
            <Button
              variant="contained"
              fullWidth
              className="h-12 rounded-2xl"
              onClick={onDone}
            >
              Done
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Dialog>
  );
};

export default TripSummaryDialog;

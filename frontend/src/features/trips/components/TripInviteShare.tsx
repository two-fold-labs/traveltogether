import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { type ReactNode } from 'react';

import { Icon } from '@/components/ui/Icon';
import { joinTripPath } from '@/lib/routes';

import { useShareFeedback } from '../hooks/useShareFeedback';
import { type Trip } from '../types';

const inviteUrl = (tripId: string) =>
  `${window.location.origin}${joinTripPath(tripId)}`;

interface TripInviteShareProps {
  trip: Pick<Trip, 'tripId' | 'name'>;
  // Extra action beside "Share link", e.g. the dialog's Done button
  children?: ReactNode;
}

const TripInviteShare = ({ trip, children }: TripInviteShareProps) => {
  const {
    copyCode,
    shareLink,
    codeLabel,
    linkLabel,
    codeSucceeded,
    linkSucceeded,
  } = useShareFeedback();

  return (
    <Stack spacing={3}>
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
          className="min-h-10 shrink-0"
        >
          {codeLabel ?? 'Copy code'}
        </Button>
      </Stack>

      <Typography variant="body2" color="text.secondary">
        Share this code, or send the join link so friends can open the invite.
      </Typography>

      <Stack direction="row" spacing={2}>
        <Button
          variant="subtle"
          fullWidth
          className="h-12 rounded-2xl"
          startIcon={<Icon name={linkSucceeded ? 'check' : 'shareNodes'} />}
          onClick={() =>
            void shareLink({ title: trip.name, url: inviteUrl(trip.tripId) })
          }
        >
          {linkLabel ?? 'Share link'}
        </Button>
        {children}
      </Stack>
    </Stack>
  );
};

export default TripInviteShare;

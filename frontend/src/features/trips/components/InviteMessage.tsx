import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { type ReactNode } from 'react';
import { Link } from 'react-router';

import { ROUTES } from '@/lib/routes';

interface InviteMessageProps {
  title: string;
  children: ReactNode;
  // Main button; "Back home" becomes the secondary one
  action?: ReactNode;
}

const InviteMessage = ({ title, children, action }: InviteMessageProps) => (
  <Stack spacing={8} className="p-5">
    <Stack spacing={2}>
      <Typography variant="overline" color="text.secondary">
        Trip Sync
      </Typography>
      <Typography variant="h2" component="h1">
        {title}
      </Typography>
      <Typography color="text.secondary">{children}</Typography>
    </Stack>
    <Stack spacing={2}>
      {action}
      <Button
        variant={action ? 'subtle' : 'contained'}
        fullWidth
        className="h-12 rounded-2xl"
        component={Link}
        to={ROUTES.HOME}
      >
        Back home
      </Button>
    </Stack>
  </Stack>
);

export default InviteMessage;

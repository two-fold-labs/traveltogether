import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

const TONE_CLASS = {
  brand: 'border-transparent bg-primary/15 text-primary',
  muted: 'border-border bg-background text-muted-foreground',
} as const;

interface TripBadgeProps {
  tone: keyof typeof TONE_CLASS;
  children: ReactNode;
}

// Small pill for a trip's status or the user's role on it
const TripBadge = ({ tone, children }: TripBadgeProps) => (
  <Typography
    variant="badge"
    component="span"
    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 ${TONE_CLASS[tone]}`}
  >
    {children}
  </Typography>
);

export default TripBadge;

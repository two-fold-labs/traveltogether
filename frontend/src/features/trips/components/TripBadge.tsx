import Typography from '@mui/material/Typography';
import { cva, type VariantProps } from 'class-variance-authority';
import { type ReactNode } from 'react';

const badgeVariants = cva(
  'inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5',
  {
    variants: {
      tone: {
        brand: 'border-transparent bg-primary/15 text-primary',
        muted: 'border-border bg-background text-muted-foreground',
      },
    },
  },
);

interface TripBadgeProps {
  tone: NonNullable<VariantProps<typeof badgeVariants>['tone']>;
  children: ReactNode;
}

// Small pill for a trip's status or the user's role on it
const TripBadge = ({ tone, children }: TripBadgeProps) => (
  <Typography
    variant="badge"
    component="span"
    className={badgeVariants({ tone })}
  >
    {children}
  </Typography>
);

export default TripBadge;

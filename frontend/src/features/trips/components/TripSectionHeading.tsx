import Typography from '@mui/material/Typography';

import { Icon, type IconName } from '@/components/ui/Icon';

interface TripSectionHeadingProps {
  id: string;
  icon: IconName;
  title: string;
  count?: number;
}

const TripSectionHeading = ({
  id,
  icon,
  title,
  count,
}: TripSectionHeadingProps) => (
  <Typography
    id={id}
    variant="overline"
    component="h2"
    color="text.secondary"
    className="flex items-center gap-1.5"
  >
    <Icon name={icon} className="text-brand-500" />
    {title}
    {count !== undefined && (
      <Typography
        variant="badge"
        component="span"
        className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-foreground"
      >
        {count}
      </Typography>
    )}
  </Typography>
);

export default TripSectionHeading;

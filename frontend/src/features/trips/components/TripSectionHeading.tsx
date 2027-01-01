import Stack from '@mui/material/Stack';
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
  <Stack
    id={id}
    component="h2"
    direction="row"
    spacing={1.5}
    className="items-center"
  >
    <Icon name={icon} className="text-xs text-brand-500" />
    <Typography variant="overline" component="span" color="text.secondary">
      {title}
    </Typography>
    {count !== undefined && (
      <Typography
        variant="badge"
        component="span"
        className="h-5 min-w-5 rounded-full bg-muted px-1.5 text-center leading-5 text-foreground"
      >
        {count}
      </Typography>
    )}
  </Stack>
);

export default TripSectionHeading;

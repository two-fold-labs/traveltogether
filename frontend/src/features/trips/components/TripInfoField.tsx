import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Icon, type IconName } from '@/components/ui/Icon';

interface TripInfoFieldProps {
  label: string;
  icon: IconName;
  value: string;
  // Second line under the value, e.g. an address
  detail?: string;
}

// Read-only label and value. Render inside a <dl>.
const TripInfoField = ({ label, icon, value, detail }: TripInfoFieldProps) => (
  <Stack spacing={1.5}>
    <Typography variant="overline" component="dt" color="text.secondary">
      {label}
    </Typography>
    <Stack
      component="dd"
      direction="row"
      spacing={2.5}
      className="items-center rounded-2xl border border-border bg-card px-4 py-3"
    >
      <Icon name={icon} className="shrink-0 text-muted-foreground" />
      <Stack className="min-w-0">
        <Typography
          variant="body1"
          component="span"
          className="font-medium wrap-anywhere"
        >
          {value}
        </Typography>
        {detail && (
          <Typography
            variant="body2"
            component="span"
            color="text.secondary"
            className="wrap-anywhere"
          >
            {detail}
          </Typography>
        )}
      </Stack>
    </Stack>
  </Stack>
);

export default TripInfoField;

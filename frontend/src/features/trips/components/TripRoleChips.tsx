import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import type { TripListRole } from '../constants';
import { TRIP_ROLE_FILTERS } from '../myTripsFilters';

interface TripRoleChipsProps {
  value: TripListRole;
  onChange: (value: TripListRole) => void;
}

const TripRoleChips = ({ value, onChange }: TripRoleChipsProps) => (
  <Stack
    direction="row"
    useFlexGap
    spacing={1.5}
    role="group"
    aria-label="Filter by role"
    className="flex-wrap"
  >
    {TRIP_ROLE_FILTERS.map(({ value: filter, label }) => {
      const isSelected = filter === value;

      return (
        <Chip
          key={filter}
          label={label}
          size="small"
          color={isSelected ? 'primary' : 'default'}
          variant={isSelected ? 'filled' : 'outlined'}
          aria-pressed={isSelected}
          onClick={() => onChange(filter)}
          className="font-semibold"
        />
      );
    })}
  </Stack>
);

export default TripRoleChips;

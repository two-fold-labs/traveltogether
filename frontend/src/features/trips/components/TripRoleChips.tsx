import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import { TRIP_ROLE_FILTERS, type TripRoleFilter } from '../myTripsFilters';

interface TripRoleChipsProps {
  value: TripRoleFilter;
  onChange: (value: TripRoleFilter) => void;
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

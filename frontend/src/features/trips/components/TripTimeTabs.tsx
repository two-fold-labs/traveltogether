import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { TRIP_TIME_TABS, type TripTimeTab } from '../myTripsFilters';

interface TripTimeTabsProps {
  value: TripTimeTab;
  counts: Record<TripTimeTab, number>;
  onChange: (value: TripTimeTab) => void;
}

const TripTimeTabs = ({ value, counts, onChange }: TripTimeTabsProps) => (
  <ToggleButtonGroup
    exclusive
    fullWidth
    value={value}
    // null when the selected button is clicked again; keep the current tab
    onChange={(_, next: TripTimeTab | null) => next && onChange(next)}
    aria-label="Trip time"
    className="gap-1 rounded-2xl bg-muted p-1"
  >
    {TRIP_TIME_TABS.map(({ value: tab, label }) => (
      <ToggleButton
        key={tab}
        value={tab}
        className="m-0 h-10 rounded-xl border-0 text-xs font-bold text-muted-foreground aria-pressed:bg-card aria-pressed:text-primary aria-pressed:shadow-sm"
      >
        {label} ({counts[tab]})
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

export default TripTimeTabs;

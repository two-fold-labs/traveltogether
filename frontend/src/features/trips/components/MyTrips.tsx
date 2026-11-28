import Stack from '@mui/material/Stack';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';

import { isTripOwner } from '../isTripOwner';
import { getMockTrips } from '../mockTrips';
import {
  parseTripTimeTab,
  TRIP_TAB_PARAM,
  type TripRoleFilter,
  type TripTimeTab,
} from '../myTripsFilters';
import { splitTripsByTime } from '../splitTripsByTime';
import MyTripsHeader from './MyTripsHeader';
import TripList from './TripList';
import TripRoleChips from './TripRoleChips';
import TripTimeTabs from './TripTimeTabs';

interface MyTripsProps {
  currentUserId: string;
}

const getEmptyMessage = (tab: TripTimeTab, role: TripRoleFilter) => {
  if (role !== 'all') {
    return `No ${tab} trips for this filter.`;
  }

  return tab === 'upcoming'
    ? 'No upcoming trips yet. Plan one or join with a code.'
    : 'No past trips yet.';
};

const MyTrips = ({ currentUserId }: MyTripsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = parseTripTimeTab(searchParams.get(TRIP_TAB_PARAM));
  const [role, setRole] = useState<TripRoleFilter>('all');

  // replace: switching tabs shouldn't add browser history entries
  const handleTabChange = (next: TripTimeTab) => {
    setSearchParams(
      (params) => {
        params.set(TRIP_TAB_PARAM, next);

        return params;
      },
      { replace: true },
    );
  };

  // TODO(TT-9): replace mock data with useTrips() (loading and error states)
  const trips = useMemo(() => getMockTrips(currentUserId), [currentUserId]);
  const tripsByTime = useMemo(() => splitTripsByTime(trips), [trips]);

  const visibleTrips = tripsByTime[tab].filter((trip) => {
    if (role === 'all') {
      return true;
    }

    return isTripOwner(currentUserId, trip) === (role === 'owner');
  });

  // TODO(TT-21): open the trip page from onViewTrip
  // TODO(TT-22): open the edit page from onEditTrip
  return (
    <Stack spacing={5}>
      <MyTripsHeader />

      <Stack spacing={3}>
        <TripTimeTabs
          value={tab}
          counts={{
            upcoming: tripsByTime.upcoming.length,
            past: tripsByTime.past.length,
          }}
          onChange={handleTabChange}
        />
        <TripRoleChips value={role} onChange={setRole} />
      </Stack>

      <Stack component="section" aria-label={`${tab} trips`} spacing={3}>
        <TripList
          currentUserId={currentUserId}
          trips={visibleTrips}
          isLoading={false}
          emptyMessage={getEmptyMessage(tab, role)}
          onViewTrip={() => undefined}
          onEditTrip={() => undefined}
        />
      </Stack>
    </Stack>
  );
};

export default MyTrips;

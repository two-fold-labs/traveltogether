import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

import ErrorState from '@/components/ui/ErrorState';

import type { TripListRole } from '../constants';
import { useTrips } from '../hooks/useTrips';
import {
  parseTripTimeTab,
  TRIP_TAB_PARAM,
  type TripTimeTab,
} from '../myTripsFilters';
import MyTripsHeader from './MyTripsHeader';
import TripList from './TripList';
import TripRoleChips from './TripRoleChips';
import TripTimeTabs from './TripTimeTabs';

interface MyTripsProps {
  currentUserId: string;
}

const getEmptyMessage = (tab: TripTimeTab, role: TripListRole) => {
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
  const [role, setRole] = useState<TripListRole>('all');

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
  const { data, isError, isFetching, isLoading, refetch } = useTrips(tab, role);

  if (isError && !data) {
    return (
      <ErrorState
        title="Can't load your trips"
        message="Something went wrong while loading your trips. Try again in a moment."
        onRetry={() => void refetch()}
        isRetrying={isFetching}
      />
    );
  }

  const trips = data?.trips ?? [];

  // TODO(TT-21): open the trip page from onViewTrip
  // TODO(TT-22): open the edit page from onEditTrip
  return (
    <Stack spacing={5}>
      <MyTripsHeader />

      <Stack spacing={3}>
        <TripTimeTabs value={tab} onChange={handleTabChange} />
        <TripRoleChips value={role} onChange={setRole} />
      </Stack>

      <Stack component="section" aria-label={`${tab} trips`} spacing={3}>
        <TripList
          currentUserId={currentUserId}
          trips={trips}
          isLoading={isLoading}
          emptyMessage={getEmptyMessage(tab, role)}
          onViewTrip={() => undefined}
          onEditTrip={() => undefined}
        />
      </Stack>
    </Stack>
  );
};

export default MyTrips;

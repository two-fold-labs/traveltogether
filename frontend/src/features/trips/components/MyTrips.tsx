import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import ErrorState from '@/components/ui/ErrorState';
import { tripPath } from '@/lib/routes';

import {
  TRIP_LIST_ROLE,
  TRIP_LIST_VIEW,
  type TripListRole,
} from '../constants';
import { useTrips } from '../hooks/useTrips';
import {
  parseTripTimeTab,
  TRIP_TAB_PARAM,
  type TripTimeTab,
} from '../myTripsFilters';
import { type TripPageState } from '../tripPageOrigin';
import MyTripsHeader from './MyTripsHeader';
import TripList from './TripList';
import TripRoleChips from './TripRoleChips';
import TripTimeTabs from './TripTimeTabs';

interface MyTripsProps {
  currentUserId: string;
}

const getEmptyMessage = (tab: TripTimeTab, role: TripListRole) => {
  if (role !== TRIP_LIST_ROLE.ALL) {
    return `No ${tab} trips for this filter.`;
  }

  return tab === TRIP_LIST_VIEW.UPCOMING
    ? 'No upcoming trips yet. Plan one or join with a code.'
    : 'No past trips yet.';
};

const MyTrips = ({ currentUserId }: MyTripsProps) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = parseTripTimeTab(searchParams.get(TRIP_TAB_PARAM));
  const [role, setRole] = useState<TripListRole>(TRIP_LIST_ROLE.ALL);

  const { data, isLoadingError, isFetching, isPending, refetch } = useTrips(
    tab,
    role,
  );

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

  const trips = data?.trips ?? [];

  const openTrip = (tripId: string) => {
    const state: TripPageState = { from: tab };

    void navigate(tripPath(tripId), { state });
  };

  // TODO(TT-22): open the edit page from onEditTrip
  return (
    <Stack spacing={5}>
      <MyTripsHeader />

      <Stack spacing={3}>
        <TripTimeTabs value={tab} onChange={handleTabChange} />
        <TripRoleChips value={role} onChange={setRole} />
      </Stack>

      {/* The error replaces only the list, so the tabs and role chips stay
          usable and the user can switch to another filter */}
      <Stack component="section" aria-label={`${tab} trips`} spacing={3}>
        {isLoadingError ? (
          <ErrorState
            title={`Can't load your ${tab} trips`}
            message="Something went wrong while loading your trips. Try again in a moment."
            onRetry={() => void refetch()}
            isRetrying={isFetching}
          />
        ) : (
          <TripList
            currentUserId={currentUserId}
            trips={trips}
            isLoading={isPending}
            emptyMessage={getEmptyMessage(tab, role)}
            onViewTrip={openTrip}
            onEditTrip={() => undefined}
          />
        )}
      </Stack>
    </Stack>
  );
};

export default MyTrips;

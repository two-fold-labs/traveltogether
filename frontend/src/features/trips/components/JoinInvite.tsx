import ErrorState from '@/components/ui/ErrorState';

import { FINAL_TRIP_STATUSES } from '../constants';
import { useTripInvite } from '../hooks/useTripInvite';
import InviteAlreadyJoined from './InviteAlreadyJoined';
import InviteDetails from './InviteDetails';
import InviteEnded from './InviteEnded';
import InviteInvalidCode from './InviteInvalidCode';
import InviteLoading from './InviteLoading';
import InviteUnavailable from './InviteUnavailable';

interface JoinInviteProps {
  tripId: string | undefined;
}

const JoinInvite = ({ tripId }: JoinInviteProps) => {
  const { data, isPending, isError, error, refetch, isFetching } =
    useTripInvite(tripId);

  if (tripId && isPending) {
    return <InviteLoading />;
  }

  if (!tripId || (isError && error.status === 422)) {
    return <InviteInvalidCode code={tripId ?? ''} />;
  }

  if (isError && error.status === 404) {
    return <InviteUnavailable code={tripId} />;
  }

  if (isError || !data) {
    return (
      <ErrorState
        size="page"
        title="Couldn't load this invite"
        message="Check your connection and try again."
        onRetry={() => void refetch()}
        isRetrying={isFetching}
      />
    );
  }

  // Checked before the status: members can still open a trip that has ended
  if (data.trip.alreadyJoined) {
    return (
      <InviteAlreadyJoined
        tripId={data.trip.tripId}
        tripName={data.trip.name}
      />
    );
  }

  if (FINAL_TRIP_STATUSES.includes(data.trip.status)) {
    return <InviteEnded tripName={data.trip.name} />;
  }

  // Keyed so mutation and form state reset when :tripId changes on the same route.
  return <InviteDetails key={data.trip.tripId} trip={data.trip} />;
};

export default JoinInvite;

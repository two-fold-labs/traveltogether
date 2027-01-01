import { Navigate, useParams } from 'react-router';

import { useCurrentUser } from '@/features/auth';
import { TripDetails } from '@/features/trips';
import { ROUTES } from '@/lib/routes';

const TripPage = () => {
  const currentUser = useCurrentUser();
  const { tripId } = useParams();

  // The route always has :tripId; this only narrows the type
  if (!tripId) {
    return <Navigate to={ROUTES.TRIPS} replace />;
  }

  return (
    <main className="mx-auto min-h-0 w-full max-w-4xl flex-1 overflow-y-auto px-3 py-4 sm:px-4 sm:py-6">
      {/* Keyed so page state, e.g. "Copied", resets when :tripId changes */}
      <TripDetails
        key={tripId}
        currentUserId={currentUser.id}
        tripId={tripId}
      />
    </main>
  );
};

export default TripPage;

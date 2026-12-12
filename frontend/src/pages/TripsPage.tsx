import { useCurrentUser } from '@/features/auth';
import { MyTrips } from '@/features/trips';

const TripsPage = () => {
  const currentUser = useCurrentUser();

  return (
    <main className="mx-auto min-h-0 w-full max-w-4xl flex-1 overflow-y-auto px-3 py-4 sm:px-4 sm:py-6">
      <MyTrips currentUserId={currentUser.id} />
    </main>
  );
};

export default TripsPage;

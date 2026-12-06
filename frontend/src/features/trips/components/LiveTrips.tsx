import type { Trip } from '../types';
import LiveTripCard from './LiveTripCard';

interface LiveTripsProps {
  trips: Trip[];
}

const LiveTrips = ({ trips }: LiveTripsProps) => {
  return trips.map((trip) => (
    <LiveTripCard key={trip.tripId} trip={trip} onOpen={() => undefined} />
  ));
};

export default LiveTrips;

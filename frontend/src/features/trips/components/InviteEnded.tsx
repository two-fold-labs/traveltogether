import InviteMessage from './InviteMessage';

interface InviteEndedProps {
  tripName: string;
}

const InviteEnded = ({ tripName }: InviteEndedProps) => (
  <InviteMessage title="This trip is no longer available">
    You can&apos;t join {tripName} anymore. It may have ended, been cancelled or
    expired.
  </InviteMessage>
);

export default InviteEnded;

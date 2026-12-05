import InviteMessage from './InviteMessage';

interface InviteEndedProps {
  tripName: string;
}

const InviteEnded = ({ tripName }: InviteEndedProps) => (
  <InviteMessage title="This trip has ended">
    You can&apos;t join {tripName} because it has already ended.
  </InviteMessage>
);

export default InviteEnded;

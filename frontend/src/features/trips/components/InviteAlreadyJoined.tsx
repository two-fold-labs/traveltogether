import InviteMessage from './InviteMessage';

interface InviteAlreadyJoinedProps {
  tripName: string;
}

const InviteAlreadyJoined = ({ tripName }: InviteAlreadyJoinedProps) => (
  <InviteMessage title="You're already on this trip">
    {tripName} is already on your list.
  </InviteMessage>
);

export default InviteAlreadyJoined;

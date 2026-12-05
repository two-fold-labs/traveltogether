import InviteMessage from './InviteMessage';

interface InviteUnavailableProps {
  code: string;
}

const InviteUnavailable = ({ code }: InviteUnavailableProps) => (
  <InviteMessage title="This invite isn't available">
    We couldn&apos;t find a trip for {code || 'that code'}. Ask your friend to
    share the link again.
  </InviteMessage>
);

export default InviteUnavailable;

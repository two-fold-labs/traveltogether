import InviteMessage from './InviteMessage';

interface InviteInvalidCodeProps {
  code: string;
}

const InviteInvalidCode = ({ code }: InviteInvalidCodeProps) => (
  <InviteMessage title="That code doesn't look right">
    {code ? `"${code}" isn't a valid trip code.` : 'No trip code was provided.'}{' '}
    Trip codes look like TT-ABCD2345. Check it and try again.
  </InviteMessage>
);

export default InviteInvalidCode;

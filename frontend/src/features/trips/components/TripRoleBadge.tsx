import { Icon } from '@/components/ui/Icon';

import TripBadge from './TripBadge';

interface TripRoleBadgeProps {
  isOwner: boolean;
}

const TripRoleBadge = ({ isOwner }: TripRoleBadgeProps) => (
  <TripBadge tone={isOwner ? 'brand' : 'muted'}>
    <Icon name={isOwner ? 'crown' : 'userGroup'} />
    {isOwner ? 'Owner' : 'Participant'}
  </TripBadge>
);

export default TripRoleBadge;

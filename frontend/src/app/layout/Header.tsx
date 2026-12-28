import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { Link } from 'react-router';

import DarkModeButton from '@/components/ui/DarkModeButton';
import Logo from '@/components/ui/Logo';
import { JoinTripButton, CreateTripButton } from '@/features/trips';
import { ROUTES } from '@/lib/routes';

interface HeaderProps {
  onJoinTrip: () => void;
}

const Header = ({ onJoinTrip }: HeaderProps) => (
  <AppBar component="header">
    <Toolbar
      disableGutters
      className="mx-auto w-full max-w-4xl justify-between gap-2 px-3 sm:px-4"
    >
      <Link to={ROUTES.HOME} className="flex items-center">
        <Logo />
      </Link>

      <nav
        aria-label="Primary"
        className="flex shrink-0 items-center gap-1.5 sm:gap-2"
      >
        <JoinTripButton onClick={onJoinTrip} />
        <CreateTripButton />
        <DarkModeButton />
      </nav>
    </Toolbar>
  </AppBar>
);

export default Header;

import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import App from '@/App';
import { ROUTES } from '@/lib/routes';
import CreateTripPage from '@/pages/CreateTripPage';
import HomePage from '@/pages/HomePage';
import JoinTripPage from '@/pages/JoinTripPage';
import TripPage from '@/pages/TripPage';
import TripsPage from '@/pages/TripsPage';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<App />}>
          <Route index element={<HomePage />} />
          <Route path={ROUTES.CREATE_TRIP} element={<CreateTripPage />} />
          <Route path={ROUTES.TRIPS} element={<TripsPage />} />
          <Route path={ROUTES.TRIP} element={<TripPage />} />
          <Route path={ROUTES.JOIN} element={<JoinTripPage />} />
        </Route>

        {/* Catch-all route redirecting to home */}
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;

import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';

/**
 * Root Application Component
 *
 * Provides top-level routing for the SKILLTRACE platform.
 * Sub-pages and modular business logic are encapsulated within `src/pages/` and `src/routes/`.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

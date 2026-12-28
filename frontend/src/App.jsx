import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Mappa from './pages/Mappa';
import NotFound from './pages/NotFound';
import Registrazione from './pages/Registrazione';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Mappa />} />
      <Route path="/registrazione" element={<Registrazione />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
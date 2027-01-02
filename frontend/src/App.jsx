import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import Navbar from './components/Navbar';
import RichiedeLogin from './components/RichiedeLogin';
import CreaAnnuncio from './pages/CreaAnnuncio';
import Login from './pages/Login';
import Mappa from './pages/Mappa';
import NotFound from './pages/NotFound';
import Registrazione from './pages/Registrazione';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Mappa />} />
      <Route path="/registrazione" element={<Registrazione />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/annunci/nuovo"
        element={
          <RichiedeLogin>
            <CreaAnnuncio />
          </RichiedeLogin>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
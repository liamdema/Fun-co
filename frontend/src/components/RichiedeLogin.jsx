import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function RichiedeLogin({ children }) {
  const { utente } = useAuth();
  const location = useLocation();

  if (!utente) return <Navigate to="/login" replace state={{ da: location }} />;
  return children;
}

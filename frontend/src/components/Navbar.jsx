import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Navbar() {
  const { utente, esci } = useAuth();

  return (
    <nav className="navbar" aria-label="Principale">
      <Link to="/">Fun &amp; Co.</Link>
      <div className="navbar-azioni">
        {utente ? (
          <>
            <Link to="/annunci/nuovo">Nuova attività</Link>
            <span>{utente.nome ?? utente.email}</span>
            <button type="button" onClick={esci}>Esci</button>
          </>
        ) : (
          <>
            <Link to="/registrazione">Registrati</Link>
            <Link to="/login">Accedi</Link>
          </>
        )}
      </div>
    </nav>
  );
}
import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const { utente, accedi } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errore, setErrore] = useState('');
  const [invio, setInvio] = useState(false);

  async function invia(e) {
    e.preventDefault();
    setErrore('');
    setInvio(true);
    try {
      await accedi(email, password);
    } catch (err) {
      setErrore(err.message);
    } finally {
      setInvio(false);
    }
  }

  if (utente) return <Navigate to={location.state?.da ?? '/'} replace />;

  return (
    <main>
      <h1>Accedi</h1>
      <form onSubmit={invia}>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {errore && <p role="alert">{errore}</p>}
        <button type="submit" disabled={invio}>Accedi</button>
      </form>
      <p>
        Non hai un account? <Link to="/registrazione">Registrati</Link>
      </p>
    </main>
  );
}

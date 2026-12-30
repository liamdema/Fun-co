import { createContext, useContext, useEffect, useState } from 'react';
import { api, SESSIONE_SCADUTA, tokenStore } from '../api/client';

const UTENTE_KEY = 'funco_utente';
const AuthContext = createContext(null);

function utenteSalvato() {
  if (!tokenStore.get()) return null;
  try {
    return JSON.parse(localStorage.getItem(UTENTE_KEY));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [utente, setUtente] = useState(utenteSalvato);

  async function accedi(email, password) {
    const risposta = await api('/auth/login', { method: 'POST', body: { email, password } });
    tokenStore.set(risposta.token);
    localStorage.setItem(UTENTE_KEY, JSON.stringify(risposta.utente));
    setUtente(risposta.utente);
  }

  function esci() {
    tokenStore.clear();
    localStorage.removeItem(UTENTE_KEY);
    setUtente(null);
  }

  useEffect(() => {
    window.addEventListener(SESSIONE_SCADUTA, esci);
    return () => window.removeEventListener(SESSIONE_SCADUTA, esci);
  }, []);

  return <AuthContext.Provider value={{ utente, accedi, esci }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

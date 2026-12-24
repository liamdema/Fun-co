import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { TIPI_ATTIVITA } from '../constants/tipoAttivita';

export default function Registrazione() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [interessi, setInteressi] = useState([]);
  const [errore, setErrore] = useState('');
  const [invio, setInvio] = useState(false);
  const [registrato, setRegistrato] = useState(false);

  function cambiaInteresse(valore) {
    setInteressi((scelti) =>
      scelti.includes(valore) ? scelti.filter((v) => v !== valore) : [...scelti, valore],
    );
  }

  async function invia(e) {
    e.preventDefault();
    setErrore('');
    setInvio(true);
    try {
      await api('/auth/registrazione', {
        method: 'POST',
        body: { nome, email, password, interessi },
      });
      setRegistrato(true);
    } catch (err) {
      setErrore(err.message);
    } finally {
      setInvio(false);
    }
  }

  if (registrato) {
    return (
      <main>
        <h1>Registrazione</h1>
        <p>Account creato. Ora puoi accedere.</p>
        <Link to="/login">Accedi</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Registrazione</h1>
      <form onSubmit={invia}>
        <label>
          Nome
          <input value={nome} onChange={(e) => setNome(e.target.value)} />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        <fieldset>
          <legend>Interessi</legend>
          {TIPI_ATTIVITA.map(({ valore, etichetta }) => (
            <label key={valore}>
              <input
                type="checkbox"
                checked={interessi.includes(valore)}
                onChange={() => cambiaInteresse(valore)}
              />
              {etichetta}
            </label>
          ))}
        </fieldset>

        {errore && <p role="alert">{errore}</p>}
        <button type="submit" disabled={invio}>Registrati</button>
      </form>
    </main>
  );
}

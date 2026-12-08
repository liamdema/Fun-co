import { useEffect, useState } from 'react';
import { api } from '../api/client';

// Pagina provvisoria del setup: verifica il collegamento con il backend.
// Con la US 3 (Mappa interattiva) diventerà la mappa di Trento.
export default function Home() {
  const [stato, setStato] = useState('in verifica…');

  useEffect(() => {
    api('/health')
      .then((data) => setStato(data.status))
      .catch(() => setStato(null));
  }, []);

  return (
    <main>
      <h1>Fun &amp; Co.</h1>
      <p>Attività di gruppo a Trento.</p>
      <p>{stato === null ? 'Backend non raggiungibile' : `Backend: ${stato}`}</p>
    </main>
  );
}

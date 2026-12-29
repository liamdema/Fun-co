import Legenda from '../components/Legenda';
import { useEffect, useState } from 'react';
import MappaAttivita from '../components/MappaAttivita';
import { CENTRO_TRENTO } from '../constants/mappa';

const ATTIVITA_FINTE = [
  {
    id: '1',
    titolo: 'Corsa al parco',
    tipo: 'sport',
    posizione: { lat: 46.072, lng: 11.124 },
  },
  {
    id: '2',
    titolo: 'Visita al Castello',
    tipo: 'cultura',
    posizione: { lat: 46.075, lng: 11.128 },
  },
  {
    id: '3',
    titolo: 'Aperitivo in piazza',
    tipo: 'socializzazione',
    posizione: { lat: 46.068, lng: 11.121 },
  },
];

export default function Mappa() {
  const [attivita, setAttivita] = useState([]);
  const [selezionataId, setSelezionataId] = useState(null);
  const [avvisoGps, setAvvisoGps] = useState('');
  const [errore, setErrore] = useState('');
  const [tentativo, setTentativo] = useState(0);

  useEffect(() => {
    if (!navigator.geolocation) {
      setAvvisoGps('Posizione non disponibile: mappa centrata su Trento');
    } else {
      navigator.geolocation.getCurrentPosition(
        () => setAvvisoGps(''),
        () => setAvvisoGps('Posizione non disponibile: mappa centrata su Trento')
      );
    }
  }, []);

  useEffect(() => {
    let attivo = true;
    setErrore('');

    // Simulazione temporanea (Settimana 1): poi passeremo a GET /api/v1/annunci
    const timer = setTimeout(() => {
      if (!attivo) return;
      setAttivita(ATTIVITA_FINTE);
    }, 150);

    return () => {
      attivo = false;
      clearTimeout(timer);
    };
  }, [tentativo]);

  return (
    <main style={{ padding: '16px' }}>
      <h1>Mappa di Trento</h1>

      {avvisoGps && <p role="status">{avvisoGps}</p>}

      {errore && (
        <div role="alert">
          <p>{errore}</p>
          <button type="button" onClick={() => setTentativo((t) => t + 1)}>
            Riprova
          </button>
        </div>
      )}

      <Legenda />

      <MappaAttivita
        attivita={attivita}
        onSeleziona={(id) => setSelezionataId(id)}
      />

      {selezionataId && <p>Attività selezionata: {selezionataId}</p>}
    </main>
  );
}

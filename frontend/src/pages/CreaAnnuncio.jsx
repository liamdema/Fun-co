import { useState } from 'react';
import { CircleMarker, MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { CENTRO_TRENTO, ZOOM_INIZIALE } from '../constants/mappa';
import { TIPI_ATTIVITA } from '../constants/tipoAttivita';

const RICORRENZE = [
  { valore: 'nessuna', etichetta: 'Nessuna' },
  { valore: 'settimanale', etichetta: 'Settimanale' },
  { valore: 'mensile', etichetta: 'Mensile' },
];

function SelettorePunto({ onSeleziona }) {
  useMapEvents({
    click(e) {
      onSeleziona({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

export default function CreaAnnuncio() {
  const navigate = useNavigate();
  const [tipoAttivita, setTipoAttivita] = useState(TIPI_ATTIVITA[0].valore);
  const [dataOra, setDataOra] = useState('');
  const [durataMinuti, setDurataMinuti] = useState('60');
  const [limitePersone, setLimitePersone] = useState('4');
  const [ricorrenza, setRicorrenza] = useState('nessuna');
  const [luogoTestuale, setLuogoTestuale] = useState('');
  const [punto, setPunto] = useState(null);
  const [errore, setErrore] = useState('');
  const [invio, setInvio] = useState(false);

  async function invia(e) {
    e.preventDefault();
    setErrore('');

    if (!dataOra) {
      setErrore("Inserisci data e ora dell'attività");
      return;
    }
    const data = new Date(dataOra);
    if (Number.isNaN(data.getTime())) {
      setErrore("Data e ora dell'attività non valide");
      return;
    }

    const durata = Number(durataMinuti);
    if (!Number.isInteger(durata) || durata < 2) {
      setErrore('La durata deve essere un numero intero maggiore di 1');
      return;
    }

    const limite = Number(limitePersone);
    if (!Number.isInteger(limite) || limite < 1) {
      setErrore('Il limite di persone deve essere un numero intero maggiore di 0');
      return;
    }

    if (!luogoTestuale.trim()) {
      setErrore("Inserisci il luogo dell'attività");
      return;
    }

    if (!punto) {
      setErrore('Seleziona un punto sulla mappa');
      return;
    }

    setInvio(true);
    try {
      await api('/annunci', {
        method: 'POST',
        body: {
          tipoAttivita,
          dataOra: data.toISOString(),
          durataMinuti: durata,
          limitePersone: limite,
          ricorrenza,
          posizione: {
            luogoTestuale: luogoTestuale.trim(),
            lat: punto.lat,
            lng: punto.lng,
          },
        },
      });
      navigate('/');
    } catch (err) {
      setErrore(err.message);
    } finally {
      setInvio(false);
    }
  }

  return (
    <main>
      <h1>Crea annuncio</h1>
      <form onSubmit={invia}>
        <label>
          Tipo attività
          <select value={tipoAttivita} onChange={(e) => setTipoAttivita(e.target.value)}>
            {TIPI_ATTIVITA.map((tipo) => (
              <option key={tipo.valore} value={tipo.valore}>
                {tipo.etichetta}
              </option>
            ))}
          </select>
        </label>

        <label>
          Data e ora
          <input
            type="datetime-local"
            value={dataOra}
            onChange={(e) => setDataOra(e.target.value)}
          />
        </label>

        <label>
          Durata (minuti)
          <input
            type="number"
            min="2"
            step="1"
            value={durataMinuti}
            onChange={(e) => setDurataMinuti(e.target.value)}
          />
        </label>

        <label>
          Limite persone
          <input
            type="number"
            min="1"
            step="1"
            value={limitePersone}
            onChange={(e) => setLimitePersone(e.target.value)}
          />
        </label>

        <label>
          Ricorrenza
          <select value={ricorrenza} onChange={(e) => setRicorrenza(e.target.value)}>
            {RICORRENZE.map((opzione) => (
              <option key={opzione.valore} value={opzione.valore}>
                {opzione.etichetta}
              </option>
            ))}
          </select>
        </label>

        <label>
          Luogo
          <input
            type="text"
            value={luogoTestuale}
            onChange={(e) => setLuogoTestuale(e.target.value)}
          />
        </label>

        <div>
          <p>
            {punto
              ? `Punto selezionato: ${punto.lat.toFixed(4)}, ${punto.lng.toFixed(4)}`
              : 'Clicca sulla mappa per scegliere il punto'}
          </p>
          <MapContainer
            center={CENTRO_TRENTO}
            zoom={ZOOM_INIZIALE}
            style={{ height: '300px', width: '100%' }}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <SelettorePunto onSeleziona={setPunto} />
            {punto && <CircleMarker center={[punto.lat, punto.lng]} radius={8} />}
          </MapContainer>
        </div>

        {errore && <p role="alert">{errore}</p>}
        <button type="submit" disabled={invio}>
          {invio ? 'Salvataggio...' : 'Crea annuncio'}
        </button>
      </form>
    </main>
  );
}
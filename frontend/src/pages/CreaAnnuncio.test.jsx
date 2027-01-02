import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { api } from '../api/client';
import RichiedeLogin from '../components/RichiedeLogin';
import CreaAnnuncio from './CreaAnnuncio';

let gestoriMappa = {};
let utenteCorrente = { id: 'u1', nome: 'Mario', ruolo: 'Amico' };

vi.mock('../api/client', () => ({
  api: vi.fn(),
}));

vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({ utente: utenteCorrente }),
}));

vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }) => (
    <div
      data-testid="map"
      onClick={() => gestoriMappa.click?.({ latlng: { lat: 46.066, lng: 11.152 } })}
    >
      {children}
    </div>
  ),
  TileLayer: () => null,
  CircleMarker: ({ center }) => (
    <div data-testid="punto-selezionato">{center.join(',')}</div>
  ),
  useMapEvents: (handlers) => {
    gestoriMappa = handlers;
    return null;
  },
}));

function renderPagina() {
  return render(
    <MemoryRouter initialEntries={['/annunci/nuovo']}>
      <Routes>
        <Route path="/" element={<h1>Mappa</h1>} />
        <Route path="/login" element={<h1>Accedi</h1>} />
        <Route
          path="/annunci/nuovo"
          element={
            <RichiedeLogin>
              <CreaAnnuncio />
            </RichiedeLogin>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.clearAllMocks();
  gestoriMappa = {};
  utenteCorrente = { id: 'u1', nome: 'Mario', ruolo: 'Amico' };
});

describe('CreaAnnuncio', () => {
  test('se l’utente non è autenticato reindirizza al login', () => {
    utenteCorrente = null;
    renderPagina();

    expect(screen.getByRole('heading', { name: /accedi/i })).toBeInTheDocument();
  });

  test('mostra un errore se si invia senza selezionare un punto sulla mappa', async () => {
    const user = userEvent.setup();
    renderPagina();

    fireEvent.change(screen.getByLabelText(/data e ora/i), {
      target: { value: '2027-06-15T18:00' },
    });
    await user.type(screen.getByLabelText(/luogo/i), 'Povo');
    await user.click(screen.getByRole('button', { name: /crea annuncio/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/seleziona un punto sulla mappa/i);
    expect(api).not.toHaveBeenCalled();
  });

  test('invia POST /annunci con i dati del form e torna alla mappa', async () => {
    const user = userEvent.setup();
    api.mockResolvedValueOnce({ id: 'annuncio-1' });
    renderPagina();

    await user.selectOptions(screen.getByLabelText(/tipo attività/i), 'natura');
    fireEvent.change(screen.getByLabelText(/data e ora/i), {
      target: { value: '2027-06-15T18:00' },
    });
    const durataInput = screen.getByLabelText(/durata/i);
    await user.clear(durataInput);
    await user.type(durataInput, '90');
    const limiteInput = screen.getByLabelText(/limite persone/i);
    await user.clear(limiteInput);
    await user.type(limiteInput, '10');
    await user.selectOptions(screen.getByLabelText(/ricorrenza/i), 'settimanale');
    await user.type(screen.getByLabelText(/luogo/i), 'Parco Gocciadoro');
    await user.click(screen.getByTestId('map'));

    expect(screen.getByTestId('punto-selezionato')).toHaveTextContent('46.066,11.152');

    await user.click(screen.getByRole('button', { name: /crea annuncio/i }));

    expect(api).toHaveBeenCalledWith('/annunci', {
      method: 'POST',
      body: {
        tipoAttivita: 'natura',
        dataOra: new Date('2027-06-15T18:00').toISOString(),
        durataMinuti: 90,
        limitePersone: 10,
        ricorrenza: 'settimanale',
        posizione: {
          luogoTestuale: 'Parco Gocciadoro',
          lat: 46.066,
          lng: 11.152,
        },
      },
    });
    expect(await screen.findByRole('heading', { name: /mappa/i })).toBeInTheDocument();
  });

  test('mostra il messaggio di errore restituito dal backend', async () => {
    const user = userEvent.setup();
    api.mockRejectedValueOnce(new Error("La data dell'attività deve essere futura"));
    renderPagina();

    fireEvent.change(screen.getByLabelText(/data e ora/i), {
      target: { value: '2027-06-15T18:00' },
    });
    await user.type(screen.getByLabelText(/luogo/i), 'Povo');
    await user.click(screen.getByTestId('map'));
    await user.click(screen.getByRole('button', { name: /crea annuncio/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      "La data dell'attività deve essere futura",
    );
  });
});
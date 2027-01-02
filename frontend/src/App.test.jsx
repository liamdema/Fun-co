import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { AppRoutes } from './App';

vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }) => <div data-testid="map">{children}</div>,
  TileLayer: () => null,
  CircleMarker: () => <div data-testid="marker" />,
  useMapEvents: () => null,
}));

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('App', () => {
  test('la rotta principale mostra la mappa di Trento', async () => {
    renderAt('/');

    expect(screen.getByRole('heading', { name: /mappa di trento/i })).toBeInTheDocument();
    expect(screen.getByTestId('map')).toBeInTheDocument();
    expect(await screen.findAllByTestId('marker')).toHaveLength(3);
  });

  test('se la geolocalizzazione non è disponibile segnala che la mappa è centrata su Trento', async () => {
    vi.stubGlobal('navigator', { geolocation: undefined });

    renderAt('/');

    expect(
      await screen.findByText(/posizione non disponibile: mappa centrata su trento/i),
    ).toBeInTheDocument();
  });

  test('una pagina inesistente mostra il messaggio 404', () => {
    renderAt('/pagina-che-non-esiste');
    expect(screen.getByText(/pagina non trovata/i)).toBeInTheDocument();
  });
});

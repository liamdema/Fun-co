import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { AppRoutes } from './App';

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('App', () => {
  test('la Home mostra che il backend è attivo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'ok' }),
    }));

    renderAt('/');

    expect(screen.getByRole('heading', { name: /fun & co/i })).toBeInTheDocument();
    expect(await screen.findByText(/backend: ok/i)).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/v1/health', expect.any(Object));
  });

  test('se il backend non risponde la Home lo segnala', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('rete assente')));

    renderAt('/');

    expect(await screen.findByText(/backend non raggiungibile/i)).toBeInTheDocument();
  });

  test('una pagina inesistente mostra il messaggio 404', () => {
    renderAt('/pagina-che-non-esiste');
    expect(screen.getByText(/pagina non trovata/i)).toBeInTheDocument();
  });
});

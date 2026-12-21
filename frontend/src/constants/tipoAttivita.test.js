import { describe, expect, test } from 'vitest';
import { TIPI_ATTIVITA } from './tipoAttivita';

describe('TIPI_ATTIVITA', () => {
  test('ha gli stessi valori del backend, in ordine, con etichetta', () => {
    expect(TIPI_ATTIVITA).toEqual([
      { valore: 'sport', etichetta: 'Sport' },
      { valore: 'cultura', etichetta: 'Cultura' },
      { valore: 'socializzazione', etichetta: 'Socializzazione' },
      { valore: 'natura', etichetta: 'Natura' },
      { valore: 'giochi', etichetta: 'Giochi' },
      { valore: 'altro', etichetta: 'Altro' },
    ]);
  });
});

const { TIPI_ATTIVITA } = require('../src/models/tipoAttivita');

test('TIPI_ATTIVITA contiene i valori di TipoAttivita del D2, in ordine', () => {
  expect(TIPI_ATTIVITA).toEqual(['sport', 'cultura', 'socializzazione', 'natura', 'giochi', 'altro']);
});

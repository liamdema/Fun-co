function annuncioPubblico(annuncio) {
  const [lng, lat] = annuncio.posizione.punto.coordinates;
  return {
    id: annuncio._id.toString(),
    tipoAttivita: annuncio.tipoAttivita,
    dataOra: new Date(annuncio.dataOra).toISOString(),
    durataMinuti: annuncio.durataMinuti,
    limitePersone: annuncio.limitePersone,
    postiLiberi: annuncio.limitePersone,
    ricorrenza: annuncio.ricorrenza,
    posizione: {
      luogoTestuale: annuncio.posizione.luogoTestuale,
      lat,
      lng,
    },
  };
}

module.exports = { annuncioPubblico };
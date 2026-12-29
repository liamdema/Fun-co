import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { CATEGORIE_ATTIVITA, CENTRO_TRENTO, ZOOM_INIZIALE } from '../constants/mappa';

export default function MappaAttivita({ attivita = [], onSeleziona }) {
  return (
    <MapContainer
      center={CENTRO_TRENTO}
      zoom={ZOOM_INIZIALE}
      style={{ height: '500px', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {attivita.map((item) => {
        const colore = CATEGORIE_ATTIVITA[item.tipo]?.colore ?? '#6b7280';

        return (
          <CircleMarker
            key={item.id}
            center={[item.posizione.lat, item.posizione.lng]}
            radius={10}
            pathOptions={{ color: '#ffffff', weight: 2, fillColor: colore, fillOpacity: 0.9 }}
            eventHandlers={{
              click: () => onSeleziona && onSeleziona(item.id),
            }}
          />
        );
      })}
    </MapContainer>
  );
}

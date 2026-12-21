import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { CENTRO_TRENTO, ZOOM_INIZIALE } from '../constants/mappa';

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
      {attivita.map((item) => (
        <Marker
          key={item.id}
          position={[item.posizione.lat, item.posizione.lng]}
          eventHandlers={{
            click: () => onSeleziona && onSeleziona(item.id),
          }}
        />
      ))}
    </MapContainer>
  );
}
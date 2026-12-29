import { CATEGORIE_ATTIVITA } from '../constants/mappa';

export default function Legenda() {
  return (
    <aside
      aria-label="Legenda categorie attività"
      style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', margin: '12px 0' }}
    >
      {Object.entries(CATEGORIE_ATTIVITA).map(([chiave, { etichetta, colore }]) => (
        <div
          key={chiave}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: colore,
              display: 'inline-block',
            }}
          />
          <span>{etichetta}</span>
        </div>
      ))}
    </aside>
  );
}

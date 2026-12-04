
import { Check } from 'lucide-react';
import './MarqueeSection.css';

const topItems = [
  'Megbízható villanyszerelés',
  'Precíz munkavégzés',
  'Lakossági villanyszerelés',
  'Gyors hibaelhárítás',
  'Szakszerű kivitelezés',
  'Minőségi megoldások',
  'Pontos érkezés',
  'Ingyenes ajánlatkérés',
  'Ügyfélközpontú hozzáállás',
];

const bottomItems = [
  'Elektromos hálózat kiépítése',
  'Hálózatfelújítás',
  'Elosztótábla szerelés',
  'FI-relé beszerelés',
  'Kismegszakító csere',
  'Világítástechnika',
  'Lámpák bekötése',
  'Elektromos korszerűsítés',
  'Budapest és környéke',
  'Pest és Heves vármegye',
];

function MarqueeTrack({ items, reverse = false }) {
  return (
    <div className="marquee-track">
      <div className={`marquee-content ${reverse ? 'reverse' : ''}`}>
        <div className="marquee-group">
          {items.map((item, index) => (
            <div className="marquee-card" key={`${item}-${index}`}>
              <Check className="marquee-card-icon" size={16} strokeWidth={2.8} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="marquee-group" aria-hidden="true">
          {items.map((item, index) => (
            <div className="marquee-card" key={`${item}-copy-${index}`}>
              <Check className="marquee-card-icon" size={16} strokeWidth={2.8} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  return (
    <section className="marquee-section">
      <MarqueeTrack items={topItems} reverse />
      <MarqueeTrack items={bottomItems} />
    </section>
  );
}


import {
  ArrowUpRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  MessageCircle,
  MapPin,
} from 'lucide-react';

const highlights = [
  {
    icon: ShieldCheck,
    title: 'Biztonságközpontú szemlélet',
    description:
      'Az elektromos munkák során a biztonság és a megfelelő kivitelezés elsődleges.',
  },
  {
    icon: CheckCircle2,
    title: 'Precíz kivitelezés',
    description:
      'Átgondolt megoldások, gondos munkavégzés és odafigyelés a részletekre.',
  },
  {
    icon: MessageCircle,
    title: 'Személyes egyeztetés',
    description:
      'Minden munka előtt fontosnak tartom az igények és elképzelések megismerését.',
  },
];

function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="row align-items-center g-5">

          {/* Left image */}
          <div className="col-12 col-lg-6">
            <div className="about-image-wrapper">

              <img
                src="/images/electrician-about.jpeg"
                alt="Bobál Kornél villanyszerelési munkavégzés közben"
                className="about-image"
                loading="lazy"
              />

              <div className="about-image-label">
                <Zap size={20} />
                <span>Bobál Kornél E.V.</span>
              </div>

            </div>
          </div>

          {/* Right content */}
          <div className="col-12 col-lg-6">
            <div className="about-content">

              <span className="about-eyebrow">
                ISMERJEN MEG
              </span>

              <h2 className="about-title">
                Bobál Kornél
                <span> – villanyszerelés személyesen.</span>
              </h2>

              <p className="about-description">
                Bobál Kornél egyéni vállalkozóként lakossági
                villanyszerelési munkákat vállalok Pest
                vármegyében és környékén.
              </p>

              <p className="about-description">
                Legyen szó elektromos hálózat kiépítéséről,
                hibaelhárításról, elosztótábla szerelésről,
                világítástechnikai megoldásokról vagy meglévő
                rendszerek korszerűsítéséről, minden feladatnál
                a biztonságos és átgondolt kivitelezésre törekszem.
              </p>

              <p className="about-description">
                Fontos számomra a korrekt kommunikáció,
                az ügyfelek igényeinek megismerése és az
                adott feladathoz megfelelő megoldás megtalálása.
              </p>

              {/* Highlights */}
              <div className="about-highlights">
                {highlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div className="about-highlight" key={index}>
                      <div className="about-highlight-icon">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Work area */}
              <div className="about-location">
                <MapPin size={19} />
                <span>
                  Munkavégzés: Pest vármegye és környéke
                </span>
              </div>

              <a href="#contact" className="btn-yellow about-cta">
                Vegye fel velem a kapcsolatot
                <ArrowUpRight size={18} />
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;

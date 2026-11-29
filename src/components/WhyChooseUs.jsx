
import {
  ShieldCheck,
  ClipboardCheck,
  MessageCircle,
  Target,
  ArrowUpRight
} from 'lucide-react';

const benefits = [
  {
    icon: ShieldCheck,
    number: '01',
    title: 'Biztonság mindenekelőtt',
    description:
      'A villamos munkák során kiemelt figyelmet kap a biztonságos és átgondolt kivitelezés.',
  },
  {
    icon: ClipboardCheck,
    number: '02',
    title: 'Precíz munkavégzés',
    description:
      'A részletekre való odafigyelés és az igényes kivitelezés minden feladatnál fontos.',
  },
  {
    icon: MessageCircle,
    number: '03',
    title: 'Közvetlen kommunikáció',
    description:
      'Személyes egyeztetés, érthető tájékoztatás és az igények pontos megismerése.',
  },
  {
    icon: Target,
    number: '04',
    title: 'Egyedi megoldások',
    description:
      'Minden feladatot az adott ingatlanhoz és a megrendelő igényeihez igazítva kezelünk.',
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section section-padding" id="why-us">
      <div className="container">
        <div className="row align-items-center g-5">

          {/* Left content */}
          <div className="col-12 col-lg-5">
            <div className="why-content">

              <span className="why-eyebrow">
                MIÉRT BOBÁL KORNÉL E.V.?
              </span>

              <h2 className="why-title">
                Nem csak munka.
                <span> Felelősségteljes kivitelezés.</span>
              </h2>

              <p className="why-description">
                Az elektromos rendszerek megfelelő kialakítása
                és karbantartása fontos része otthonunk
                biztonságának. Minden feladatnál a
                megbízhatóságra, az átgondolt megoldásokra
                és az igényes munkavégzésre törekszem.
              </p>

              <a href="#contact" className="why-cta">
                Beszéljük meg az elképzeléseit
                <ArrowUpRight size={18} />
              </a>

            </div>
          </div>

          {/* Right benefit cards */}
          <div className="col-12 col-lg-7">
            <div className="row g-3">

              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    className="col-12 col-sm-6"
                    key={benefit.number}
                  >
                    <div className="why-card">

                      <div className="why-card-header">
                        <div className="why-icon">
                          <Icon size={24} strokeWidth={1.8} />
                        </div>

                        <span>{benefit.number}</span>
                      </div>

                      <h3>{benefit.title}</h3>

                      <p>{benefit.description}</p>

                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;

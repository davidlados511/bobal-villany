
import { Link } from 'react-router-dom';

import {
  Zap,
  Wrench,
  House,
  Lightbulb,
  Cable,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';

const services = [
  {
    icon: House,
    number: '01',
    title: 'Lakossági villanyszerelés',
    description:
      'Elektromos hálózatok kiépítése, korszerűsítése és javítása otthonokban.',
    path: '/villanyszereles',
  },
  {
    icon: Wrench,
    number: '02',
    title: 'Hibaelhárítás',
    description:
      'Elektromos problémák feltárása, hibák javítása és biztonságos helyreállítás.',
    path: '/hibaelharitas',
  },
  {
    icon: Cable,
    number: '03',
    title: 'Elektromos hálózat kiépítése',
    description:
      'Új elektromos vezetékek, áramkörök és hálózatok szakszerű kialakítása.',
    path: '/halozatfelujitas',
  },
  {
    icon: Zap,
    number: '04',
    title: 'Elosztótábla szerelés',
    description:
      'Biztosítéktáblák korszerűsítése, cseréje és elektromos elosztók kialakítása.',
    path: '/elosztotabla-szereles',
  },
  {
    icon: Lightbulb,
    number: '05',
    title: 'Világítástechnika',
    description:
      'Beltéri és kültéri világítások, LED rendszerek telepítése és kialakítása.',
    path: '/villanyszereles',
  },
  {
    icon: ShieldCheck,
    number: '06',
    title: 'Elektromos biztonság',
    description:
      'Elektromos rendszerek állapotának ellenőrzése és biztonságos működésének támogatása.',
    path: '/elosztotabla-szereles',
  },
];

function Services() {
  return (
    <section className="services-section section-padding" id="services">
      <div className="container">
        <div className="services-heading text-center">
          <span className="section-eyebrow">
            AMIBEN SEGÍTHETEK
          </span>

          <h2 className="section-title">
            Villanyszerelés, <span>szakszerűen.</span>
          </h2>

          <p className="section-description">
            Legyen szó kisebb javításról vagy komplett elektromos
            hálózat kialakításáról, a cél minden esetben a
            biztonságos és megbízható kivitelezés.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={service.number}
              >
                <div className="service-card">
                  <div className="service-card-top">
                    <div className="service-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <span className="service-number">
                      {service.number}
                    </span>
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link
                    to={service.path}
                    className="service-link"
                    aria-label={`${service.title} – részletek`}
                  >
                    Részletek
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="services-bottom">
          <p>
            Nem találta meg, amit keresett?
            <strong> Vegye fel velem a kapcsolatot!</strong>
          </p>

          <Link to="/#contact" className="btn-yellow">
            Kapcsolatfelvétel
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;


import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  Phone,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const servicesData = {
  villanyszereles: {
    title: 'Lakossági villanyszerelés',
    seoTitle: 'Lakossági villanyszerelés | Bobál Villany',
    description:
      'Lakossági villanyszerelés Pest vármegyében, Budapesten és Heves vármegyében. Elektromos szerelések, hálózatépítés és korszerűsítés.',
    intro:
      'Megbízható villanyszerelési megoldások otthonába. Új szerelések, kisebb javítások és elektromos munkák elvégzése az Ön igényei szerint.',
    details: [
      'Lakossági elektromos szerelések',
      'Új elektromos kiállások kialakítása',
      'Kapcsolók és konnektorok szerelése',
      'Világítási rendszerek kialakítása',
      'Elektromos hálózat bővítése',
    ],
  },

  hibaelharitas: {
    title: 'Elektromos hibaelhárítás',
    seoTitle: 'Elektromos hibaelhárítás | Bobál Villany',
    description:
      'Elektromos hibák feltárása és javítása Pest vármegyében, Budapesten és Heves vármegyében.',
    intro:
      'Problémát tapasztal az elektromos hálózatban? Segítünk a hibák feltárásában és a szükséges javítási munkák elvégzésében.',
    details: [
      'Elektromos meghibásodások feltárása',
      'Áramkimaradás okának vizsgálata',
      'Kismegszakítók és biztosítékok ellenőrzése',
      'Hibás kapcsolók és csatlakozók cseréje',
      'Elektromos kötések ellenőrzése',
    ],
  },

  halozatfelujitas: {
    title: 'Elektromos hálózat felújítása',
    seoTitle: 'Elektromos hálózat felújítása | Bobál Villany',
    description:
      'Elektromos hálózatok felújítása és korszerűsítése Pest vármegyében, Budapesten és Heves vármegyében.',
    intro:
      'Régi vagy elavult az otthoni elektromos hálózat? A korszerűsítés hozzájárulhat az elektromos rendszer biztonságosabb és megbízhatóbb működéséhez.',
    details: [
      'Régi elektromos hálózatok felmérése',
      'Vezetékek cseréje és új nyomvonalak kialakítása',
      'Új áramkörök kiépítése',
      'Elektromos kiállások áthelyezése',
      'Hálózat korszerűsítése felújítás során',
    ],
  },

  'elosztotabla-szereles': {
    title: 'Elosztótábla-szerelés',
    seoTitle: 'Elosztótábla-szerelés | Bobál Villany',
    description:
      'Elosztótáblák szerelése, cseréje és korszerűsítése Pest vármegyében, Budapesten és Heves vármegyében.',
    intro:
      'Az elektromos elosztótábla az otthoni hálózat egyik legfontosabb része. Segítünk annak kialakításában, átalakításában és korszerűsítésében.',
    details: [
      'Elektromos elosztótáblák szerelése',
      'Régi elosztótáblák cseréje',
      'Kismegszakítók beépítése és cseréje',
      'Áram-védőkapcsoló (FI-relé) beépítése',
      'Elosztótáblák átalakítása és bővítése',
    ],
  },
};

function ServicePage({ serviceKey }) {
  const service = servicesData[serviceKey];

  if (!service) return null;

  return (
    <>
      <Helmet>
        <title>{service.seoTitle}</title>

        <meta
          name="description"
          content={service.description}
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href={`https://bobalvillany.com/${serviceKey}`}
        />
      </Helmet>

      <Navbar />

      <main className="service-page">

        {/* HERO */}
        <section className="service-hero">
          <div className="container">
            <Link to="/" className="service-back">
              <ArrowLeft size={17} />
              Vissza a főoldalra
            </Link>

            <span className="service-eyebrow">
              BOBÁL VILLANY | VILLANYSZERELÉS
            </span>

            <h1>{service.title}</h1>

            <p className="service-intro">
              {service.intro}
            </p>

            <div className="service-actions">
              <a
                href="tel:+36705571110"
                className="service-call"
              >
                <Phone size={18} />
                +36 70 557 1110
              </a>

              <Link
                to="/#contact"
                className="service-contact"
              >
                Ajánlatot kérek
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICE DETAILS */}
        <section className="service-content">
          <div className="container">
            <div className="service-content-inner">

              <div>
                <span className="service-eyebrow">
                  SZOLGÁLTATÁSAINK
                </span>

                <h2>Miben tudunk segíteni?</h2>

                <p>{service.description}</p>
              </div>

              <div className="service-list">
                {service.details.map((detail) => (
                  <div
                    className="service-list-item"
                    key={detail}
                  >
                    <CheckCircle size={20} />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* SERVICE AREA */}
        <section className="service-area">
          <div className="container">
            <div className="service-area-content">

              <span className="service-eyebrow">
                SZOLGÁLTATÁSI TERÜLET
              </span>

              <h2>
                Villanyszerelés Pest és Heves vármegyében, Budapesten
              </h2>

              <p>
                A Bobál Villany lakossági villanyszerelési
                szolgáltatásokat vállal Pest vármegye teljes
                területén, Budapesten és Heves vármegyében.
                A munkavégzés helyszínéről és a részletekről
                telefonon vagy üzenetben egyeztethetünk.
              </p>

              <div className="service-area-tags">
                <span>Pest vármegye</span>
                <span>Budapest</span>
                <span>Heves vármegye</span>
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="service-cta">
          <div className="container">

            <h2>Villanyszerelésre van szüksége?</h2>

            <p>
              Vegye fel velünk a kapcsolatot, és egyeztessünk
              a szükséges munkáról!
            </p>

            <a
              href="tel:+36705571110"
              className="service-call"
            >
              <Phone size={18} />
              Hívás: +36 70 557 1110
            </a>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default ServicePage;


import { Helmet } from 'react-helmet-async';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import References from './components/References';
import Contact from './components/Contact';
import Footer from './components/Footer';

import PrivacyPolicy from './pages/PrivacyPolicy';
import ServicePage from './components/ServicePage';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Bobál Kornél E.V. | Villanyszerelő Pest vármegyében</title>

        <meta
          name="description"
          content="Villanyszerelés Pest vármegyében és környékén. Lakossági villanyszerelés, hibaelhárítás, elektromos hálózat kiépítése, elosztótábla szerelés és korszerűsítés. Keressen bizalommal!"
        />

        <meta name="author" content="Bobál Kornél E.V." />
        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://bobalvillany.com/" />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Bobál Kornél E.V. | Villanyszerelés"
        />
        <meta
          property="og:description"
          content="Lakossági villanyszerelés, hibaelhárítás és elektromos hálózatok kiépítése Pest vármegyében és környékén."
        />
        <meta property="og:locale" content="hu_HU" />

        <meta name="theme-color" content="#17191C" />
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Electrician",
      "name": "Bobál Kornél E.V.",
      "url": "https://bobalvillany.com",
      "telephone": "+36705571110",
      "email": "kornelbobal9@gmail.com",
      "description": "Lakossági villanyszerelés, hibaelhárítás, elektromos hálózat kiépítése, elosztótábla szerelés és korszerűsítés Pest vármegyében, Budapesten és Heves vármegyében.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Béke utca 24.",
        "postalCode": "2192",
        "addressLocality": "Hévízgyörk",
        "addressCountry": "HU"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Pest vármegye"
        },
        {
          "@type": "City",
          "name": "Budapest"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Heves vármegye"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Villanyszerelési szolgáltatások",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Lakossági villanyszerelés"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Villanyszerelési hibaelhárítás"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Elektromos hálózat kiépítése és felújítása"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Elosztótábla szerelés"
            }
          }
        ]
      }
    })
  }}
/>
      </Helmet>

      <Navbar />

      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <About />
        <References />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/adatkezeles" element={<PrivacyPolicy />} />

      <Route
        path="/villanyszereles"
        element={<ServicePage serviceKey="villanyszereles" />}
      />

      <Route
        path="/hibaelharitas"
        element={<ServicePage serviceKey="hibaelharitas" />}
      />

      <Route
        path="/halozatfelujitas"
        element={<ServicePage serviceKey="halozatfelujitas" />}
      />

      <Route
        path="/elosztotabla-szereles"
        element={<ServicePage serviceKey="elosztotabla-szereles" />}
      />
    </Routes>
  );
}

export default App;

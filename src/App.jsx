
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
import CookieConsent from "./components/CookieConsent";

import PrivacyPolicy from './pages/PrivacyPolicy';
import ServicePage from './components/ServicePage';

import MarqueeSection from './components/MarqueeSection';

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
        
      </Helmet>

      <Navbar />

      <main>
        <Hero />
        <MarqueeSection />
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

   <>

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

    <CookieConsent />
    </>
  );
}

export default App;

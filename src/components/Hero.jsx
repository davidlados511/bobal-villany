
import { ArrowRight, Phone, ShieldCheck, Zap, Clock } from 'lucide-react';

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center g-5">

          {/* Left content */}
          <div className="col-12 col-lg-6">
            <div className="hero-content">

              <div className="hero-label">
                <span className="hero-label-dot"></span>
                VILLANYSZERELÉS • MEGBÍZHATÓ SZAKÉRTELEM
              </div>

              <h1 className="hero-title">
                Megbízható villanyszerelés,
                <span> kompromisszumok nélkül.</span>
              </h1>

              <p className="hero-description">
                Szakszerű és átgondolt elektromos megoldások
                otthonok és vállalkozások számára.
                Minőség, biztonság és megbízhatóság minden munkánál.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="btn-yellow">
                  Ajánlatot kérek
                  <ArrowRight size={18} />
                </a>

                <a href="tel:+36300000000" className="hero-phone">
                  <Phone size={18} />
                  Hívjon bizalommal
                </a>
              </div>

              <div className="hero-benefits">
                <div className="hero-benefit">
                  <ShieldCheck size={20} />
                  <span>Biztonságos kivitelezés</span>
                </div>

                <div className="hero-benefit">
                  <Zap size={20} />
                  <span>Precíz munkavégzés</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right image */}
          <div className="col-12 col-lg-6">
            <div className="hero-image-wrapper">

              <img
                src="/images/electrician-hero.png"
                alt="Villanyszerelési munkavégzés"
                className="hero-image"
              />

              <div className="hero-image-overlay"></div>

              <div className="hero-image-card">
                <div className="hero-card-icon">
                  <Clock size={23} />
                </div>

                <div>
                  <strong>Megbízható szakértelem</strong>
                  <p>Átgondolt elektromos megoldások</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

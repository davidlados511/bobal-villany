
import {
  Zap,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { label: 'Kezdőlap', href: '#home' },
    { label: 'Szolgáltatások', href: '#services' },
    { label: 'Bemutatkozás', href: '#about' },
    { label: 'Referenciák', href: '#references' },
    { label: 'Kapcsolat', href: '#contact' },
  ];

  return (
    <footer className="footer-section">
      <div className="container">

        <div className="row g-5 footer-main">

          {/* Brand */}
          <div className="col-12 col-lg-5">
            <a href="#home" className="footer-brand">
              <div className="footer-brand-icon">
                <Zap size={24} />
              </div>

              <div className="footer-brand-text">
                <strong>BOBÁL KORNÉL</strong>
                <span>E.V. VILLANYSZERELÉS</span>
              </div>
            </a>

            <p className="footer-description">
              Lakossági villanyszerelés Pest vármegyében
              és környékén. Hibaelhárítás, elektromos
              hálózatok kiépítése, elosztótábla szerelés
              és korszerűsítés, megbízható kivitelezéssel.
            </p>

            <a href="#contact" className="footer-cta">
              Vegye fel velem a kapcsolatot
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Navigation */}
          <div className="col-6 col-lg-3">
            <h3 className="footer-heading">
              Navigáció
            </h3>

            <ul className="footer-links">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-12 col-md-6 col-lg-4">
            <h3 className="footer-heading">
              Elérhetőségek
            </h3>

            <div className="footer-contact-list">

              <a href="tel:+36705571110">
                <Phone size={17} />
                <span>+36 70 557 1110</span>
              </a>

              <a href="mailto:kornelbobal9@gmail.com">
                <Mail size={17} />
                <span>kornelbobal9@gmail.com</span>
              </a>

              <div>
                <MapPin size={17} />
                <span>Pest vármegye és környéke</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom footer */}
        <div className="footer-bottom">

          <p>
            © {currentYear} Bobál Kornél E.V.
            Minden jog fenntartva.
          </p>

          <a href="#home" className="back-to-top">
            Vissza az oldal tetejére
            <ArrowUp size={17} />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;

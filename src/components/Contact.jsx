import { useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Send,
  MessageCircle,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

// GA4-esemény küldése csak akkor, ha a látogató elfogadta
// a statisztikai sütiket, és a Google Analytics betöltődött.
function trackAnalyticsEvent(eventName) {
  try {
    const hasConsent =
      localStorage.getItem('cookie-consent') === 'accepted';

    if (hasConsent && typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        page_location: window.location.href,
      });
    }
  } catch (error) {
    // Ha a böngésző tiltja a localStorage elérését,
    // a kapcsolatfelvétel ettől még zavartalanul működik.
    console.warn('Analytics esemény nem küldhető:', error);
  }
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus({ type: '', message: '' });

    try {
      const templateParams = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        subject: formData.subject || 'Általános érdeklődés',
        service: formData.subject || 'Nincs megadva',
        message: formData.message,
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      // Csak sikeres EmailJS-küldés után mérjük az űrlapbeküldést.
      // Személyes adatot (név, telefon, e-mail, üzenet) nem küldünk a GA4-nek.
      trackAnalyticsEvent('form_submit');

      setStatus({
        type: 'success',
        message:
          'Köszönjük! Üzenetét sikeresen elküldtük. Hamarosan felvesszük Önnel a kapcsolatot.',
      });

      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('EmailJS küldési hiba:', error);

      setStatus({
        type: 'error',
        message:
          'Az üzenet küldése nem sikerült. Kérjük, próbálja újra, vagy vegye fel velünk telefonon a kapcsolatot!',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="contact-heading text-center">
          <span className="contact-eyebrow">KAPCSOLAT</span>

          <h2 className="contact-title">
            Beszéljük meg <span>az elképzeléseit!</span>
          </h2>

          <p>
            Kérdése van vagy villanyszerelőre van szüksége?
            Vegye fel velem a kapcsolatot!
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Contact information */}
          <div className="col-12 col-lg-5">
            <div className="contact-info">
              <div>
                <span className="contact-info-label">ELÉRHETŐSÉGEK</span>

                <h3>Keressen bizalommal!</h3>

                <p className="contact-info-description">
                  Írja meg, miben segíthetek, vagy vegye fel
                  velem közvetlenül a kapcsolatot.
                </p>
              </div>

              <div className="contact-items">
                <a
                  href="tel:+36705571110"
                  className="contact-item"
                  onClick={() => trackAnalyticsEvent('phone_click')}
                >
                  <div className="contact-item-icon">
                    <Phone size={21} />
                  </div>

                  <div>
                    <span>Telefon</span>
                    <strong>+36 70 557 1110</strong>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="contact-item-arrow"
                  />
                </a>

                <a
                  href="mailto:kornelbobal9@gmail.com"
                  className="contact-item"
                  onClick={() => trackAnalyticsEvent('email_click')}
                >
                  <div className="contact-item-icon">
                    <Mail size={21} />
                  </div>

                  <div>
                    <span>E-mail</span>
                    <strong>kornelbobal9@gmail.com</strong>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="contact-item-arrow"
                  />
                </a>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <span>Munkavégzés területe</span>
                    <strong>
                      Pest és Heves vármegye, valamint Budapest teljes területe
                    </strong>
                  </div>
                </div>
              </div>

              <div className="contact-availability">
                <Clock size={19} />

                <div>
                  <strong>Kapcsolatfelvétel</strong>
                  <p>Keressen telefonon vagy üzenetben!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="col-12 col-lg-7">
            <div className="contact-form-wrapper">
              <div className="contact-form-heading">
                <div>
                  <h3>Ajánlatkérés</h3>
                  <p>Töltse ki az alábbi űrlapot!</p>
                </div>

                <div className="contact-form-icon">
                  <MessageCircle size={23} />
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="contact-name">Teljes név *</label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Az Ön neve"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="contact-phone">Telefonszám *</label>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="+36..."
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      maxLength={30}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="contact-email">E-mail cím *</label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="pelda@email.hu"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      maxLength={150}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="contact-subject">Szolgáltatás</label>

                    <select
                      id="contact-subject"
                      name="subject"
                      className="form-select"
                      value={formData.subject}
                      onChange={handleChange}
                    >
                      <option value="">Válasszon szolgáltatást</option>
                      <option value="Lakossági villanyszerelés">
                        Lakossági villanyszerelés
                      </option>
                      <option value="Hibaelhárítás">Hibaelhárítás</option>
                      <option value="Hálózat kiépítése">
                        Hálózat kiépítése
                      </option>
                      <option value="Elosztótábla szerelés">
                        Elosztótábla szerelés
                      </option>
                      <option value="Világítástechnika">
                        Világítástechnika
                      </option>
                      <option value="Felújítás és korszerűsítés">
                        Felújítás és korszerűsítés
                      </option>
                      <option value="Egyéb">Egyéb</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-message">Üzenet *</label>

                    <textarea
                      id="contact-message"
                      name="message"
                      className="form-control"
                      rows="5"
                      placeholder="Írja le röviden, miben segíthetek..."
                      value={formData.message}
                      onChange={handleChange}
                      maxLength={3000}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn-yellow contact-submit"
                      disabled={isSending}
                    >
                      {isSending
                        ? 'Küldés folyamatban...'
                        : 'Üzenet elküldése'}

                      <Send size={17} />
                    </button>
                  </div>

                  {status.message && (
                    <div className="col-12">
                      <div
                        className={`contact-status ${status.type}`}
                        role="status"
                        aria-live="polite"
                      >
                        {status.type === 'success' ? (
                          <CheckCircle size={19} />
                        ) : (
                          <AlertCircle size={19} />
                        )}

                        <span>{status.message}</span>
                      </div>
                    </div>
                  )}

                  <div className="col-12">
                    <p className="contact-form-note">
                      * Kötelezően kitöltendő mezők.
                    </p>

                    <p className="contact-privacy-note">
                      A személyes adatok kezeléséről az{' '}
                      <Link to="/adatkezeles">
                        adatkezelési tájékoztatóban
                      </Link>{' '}
                      olvashat részletesebben.
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

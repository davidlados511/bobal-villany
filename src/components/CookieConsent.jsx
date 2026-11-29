import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CookieConsent.css";

const GA_ID = "G-SLLGW2LV19";
const CONSENT_KEY = "cookie-consent";

function enableAnalytics() {
  if (window.analyticsLoaded) return;

  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.analyticsLoaded = true;
}

function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const savedConsent = localStorage.getItem(CONSENT_KEY);

    setConsent(savedConsent);

    if (savedConsent === "accepted") {
      enableAnalytics();
    } else if (!savedConsent) {
      setVisible(true);
    }
  }, []);

  const saveConsent = (value) => {
    localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
    setVisible(false);

    if (value === "accepted") {
      enableAnalytics();
    } else {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
      }

      // Újratöltés után az elutasított mérés nem indul el újra.
      if (window.analyticsLoaded) {
        window.location.reload();
      }
    }
  };

  return (
    <>
      {!visible && (
        <button
          className="cookie-settings-trigger"
          onClick={() => setVisible(true)}
        >
          Süti beállítások
        </button>
      )}

      {visible && (
        <div className="cookie-banner">
          <div className="cookie-banner-content">
            <div className="cookie-banner-text">
              <h3>Sütik és adatvédelem</h3>

              <p>
                Weboldalunk a működéshez szükséges technológiákat,
                valamint az Ön hozzájárulása esetén statisztikai
                méréseket használ a látogatottság megértésére és
                a weboldal fejlesztésére.
              </p>

              <p>
                A statisztikai mérés a Google Analytics
                szolgáltatással történik.
              </p>

              <Link to="/adatkezeles">
                Adatkezelési tájékoztató
              </Link>
            </div>

            <div className="cookie-buttons">
              <button
                onClick={() => saveConsent("rejected")}
                className="cookie-reject"
              >
                Elutasítás
              </button>

              <button
                onClick={() => saveConsent("accepted")}
                className="cookie-accept"
              >
                Összes elfogadása
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CookieConsent;
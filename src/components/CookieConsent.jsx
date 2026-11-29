
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CookieConsent.css";

const GA_ID = "G-SLLGW2LV19";

function enableAnalytics() {
  if (window.analyticsLoaded) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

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

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");

    if (!consent) {
      setVisible(true);
    }

    if (consent === "accepted") {
      enableAnalytics();
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    enableAnalytics();
    setVisible(false);
  };

  const rejectCookies = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-banner-content">
        <div>
          <h3>Sütik használata</h3>

          <p>
            Weboldalunk a működéshez szükséges technológiákat,
            valamint hozzájárulás esetén statisztikai sütiket
            használ a látogatottság mérésére és a felhasználói
            élmény javítására.
          </p>

          <Link to="/adatkezeles">
            Adatkezelési tájékoztató
          </Link>
        </div>

        <div className="cookie-buttons">
          <button onClick={rejectCookies} className="cookie-reject">
            Elutasítás
          </button>

          <button onClick={acceptCookies} className="cookie-accept">
            Összes elfogadása
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;

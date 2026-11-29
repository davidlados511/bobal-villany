
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

function PrivacyPolicy() {
  return (
    <main className="privacy-section section-padding">
      <div className="container">
        <Link to="/" className="privacy-back">
          <ArrowLeft size={17} />
          Vissza a főoldalra
        </Link>

        <div className="privacy-header">
          <div className="privacy-icon">
            <ShieldCheck size={28} />
          </div>

          <span className="section-eyebrow">
            ADATVÉDELEM
          </span>

          <h1 className="section-title">
            Adatkezelési <span>tájékoztató</span>
          </h1>

          <p>
            Tájékoztató a Bobál Kornél E.V. weboldalán
            keresztül történő személyesadat-kezelésről.
          </p>
        </div>

        <div className="privacy-content">
          <section>
            <h2>1. Az adatkezelő adatai</h2>
            <p>
              Név: Bobál Kornél egyéni vállalkozó
            </p>
            <p>
              Székhely: 2192 Hévízgyörk, Béke utca 24.
            </p>
            <p>
              Nyilvántartási szám: 63103823
            </p>
            <p>
              Adószám: 92574708-1-33
            </p>
            <p>
              E-mail: kornelbobal9@gmail.com
            </p>
            <p>
              Telefon: +36 70 557 1110
            </p>
          </section>

          <section>
            <h2>2. Az adatkezelés célja</h2>
            <p>
              A weboldalon található kapcsolatfelvételi űrlap
              célja, hogy az érdeklődők ajánlatot kérhessenek,
              kérdést tehessenek fel, illetve kapcsolatba
              léphessenek a vállalkozóval villanyszerelési
              szolgáltatásokkal kapcsolatban.
            </p>
          </section>

          <section>
            <h2>3. Kezelt személyes adatok</h2>
            <p>A kapcsolatfelvételi űrlap használatakor az alábbi
              adatokat kezelhetjük:</p>
            <ul>
              <li>Név</li>
              <li>Telefonszám</li>
              <li>E-mail-cím</li>
              <li>Igényelt szolgáltatás</li>
              <li>Az üzenetben önként megadott információk</li>
            </ul>
          </section>

          <section>
            <h2>4. Az adatkezelés jogalapja</h2>
            <p>
              Az ajánlatkérés megválaszolásához és a szerződés
              megkötését megelőző lépésekhez kapcsolódó
              adatkezelés jogalapja az érintett kérésére történő
              intézkedés, az Európai Parlament és a Tanács
              2016/679/EU rendelete (GDPR) 6. cikk (1) bekezdés
              b) pontja alapján.
            </p>
            <p>
              Az általános megkeresések kezelése esetén az
              adatkezelés jogalapja az adatkezelő jogos érdeke
              lehet, a GDPR 6. cikk (1) bekezdés f) pontja
              szerint.
            </p>
          </section>

          <section>
            <h2>5. Adatfeldolgozók és adattovábbítás</h2>
            <p>
              A kapcsolatfelvételi űrlap az EmailJS szolgáltatását
              használja az üzenetek továbbítására.
            </p>
            <p>
              Az EmailJS Pte. Ltd. adatfeldolgozóként vesz részt
              az üzenetek továbbításában. A szolgáltató
              infrastruktúrája az Egyesült Államokban található,
              ezért a személyes adatok az Európai Gazdasági
              Térségen kívülre is továbbításra kerülhetnek.
            </p>
            <p>
              Az EmailJS az adattovábbítás során megfelelő
              garanciákat, többek között általános szerződési
              feltételeket alkalmaz.
            </p>
            <p>
              A szolgáltató adatvédelmi tájékoztatója:
              {' '}
              <a
                href="https://www.emailjs.com/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                EmailJS Privacy Policy
              </a>
            </p>
            <p>
              Az üzenetek fogadásához használt e-mail-szolgáltató
              szintén hozzáférhet az e-mailben továbbított
              adatokhoz.
            </p>
          </section>

          <section>
            <h2>6. Az adatok megőrzése</h2>
            <p>
              A kapcsolatfelvétel során megadott személyes
              adatokat az adatkezelő legfeljebb 1 évig őrzi meg
              az érdeklődés kezelésének lezárásától számítva.
            </p>
            <p>
              Amennyiben az adatok további megőrzését jogszabály
              vagy jogi igény érvényesítése indokolja, az
              adatkezelés a szükséges ideig folytatódhat.
            </p>
            <p>
              Az EmailJS saját rendszerében tárolt
              e-mail-előzményekre külön szolgáltatói megőrzési
              szabályok vonatkoznak.
            </p>
          </section>

          <section>
            <h2>7. Az érintettek jogai</h2>
            <p>
              Az érintett a GDPR rendelkezései alapján jogosult:
            </p>
            <ul>
              <li>Tájékoztatást és hozzáférést kérni személyes adataihoz.</li>
              <li>Kérni pontatlan személyes adatainak helyesbítését.</li>
              <li>Kérni személyes adatainak törlését.</li>
              <li>Kérni az adatkezelés korlátozását.</li>
              <li>Élni az adathordozhatósághoz való jogával, ha annak feltételei fennállnak.</li>
              <li>Tiltakozni a jogos érdeken alapuló adatkezelés ellen.</li>
            </ul>
            <p>
              Az érintett a fenti jogait az alábbi e-mail-címen
              gyakorolhatja:
              {' '}
              <a href="mailto:kornelbobal9@gmail.com">
                kornelbobal9@gmail.com
              </a>
            </p>
            <p>
              A kérelmekre főszabály szerint egy hónapon belül
              választ adunk.
            </p>
          </section>

          <section>
            <h2>8. Panasz benyújtása</h2>
            <p>
              Amennyiben az érintett úgy véli, hogy személyes
              adatainak kezelése sérti a jogszabályokat,
              panasszal fordulhat a Nemzeti Adatvédelmi és
              Információszabadság Hatósághoz (NAIH).
            </p>
            <p>
              Weboldal:
              {' '}
              <a
                href="https://www.naih.hu/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.naih.hu
              </a>
            </p>
            <p>
              E-mail: ugyfelszolgalat@naih.hu
            </p>
            <p>
              Telefon: +36 1 391 1400
            </p>
          </section>

          <section>
            <h2>9. Adatbiztonság</h2>
            <p>
              Az adatkezelő törekszik arra, hogy a személyes
              adatokat megfelelő technikai és szervezési
              intézkedésekkel védje a jogosulatlan hozzáférés,
              megváltoztatás, nyilvánosságra hozatal,
              törlés vagy megsemmisülés ellen.
            </p>
          </section>

          <section>
            <h2>10. Kapcsolat</h2>
            <p>
              Adatkezeléssel kapcsolatos kérdés esetén az
              adatkezelő az alábbi elérhetőségeken érhető el:
            </p>
            <p>
              Bobál Kornél E.V.
            </p>
            <p>
              E-mail: kornelbobal9@gmail.com
            </p>
            <p>
              Telefon: +36 70 557 1110
            </p>
          </section>

          <p className="privacy-date">
            Utolsó frissítés: 2026. november 29.
          </p>
        </div>
      </div>
    </main>
  );
}

export default PrivacyPolicy;

/*
 * EMD v2.1 – interface translations and language switcher.
 * Loaded with <script defer src="lang/lang.js"> on every public page.
 * Each page sets <body data-page="..."> (home is the default).
 * Keys are identical across languages; a missing key falls back to English.
 */
document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    const translations = {
        en: {
            "meta.title": "EMD | Day & Night Electricity Meter & kWh Tracker",
            "meta.description": "Track your Day & Night electricity meter readings in 30 seconds. Calculate monthly kWh usage, spot billing overcharges, and export PDF reports.",
            "meta.keywords": "electricity meter tracker, day night kwh calculator, dual tariff meter reading, energy consumption dashboard",
            "nav.login": "Login",
            "nav.dashboard": "Dashboard",
            "cookie.title": "We value your privacy",
            "cookie.text": "We use cookies for anonymous analytics to improve EMD. Non-essential cookies are set only if you accept.",
            "cookie.accept": "Accept",
            "cookie.reject": "Reject",
            "cookie.policy": "Cookie Policy",
            "hero.badge": "Smart Dual-Zone Energy Monitoring",
            "hero.title": "Track & Analyze Your Electricity Consumption",
            "hero.description": "Register your monthly Day & Night meter readings, detect billing discrepancies, and visualize your monthly and yearly kWh usage in a clean Material dashboard.",
            "hero.dashboard": "Go to Dashboard",
            "hero.register": "Register Free",
            "hero.signin": "Sign In to Dashboard",
            "why.title": "Why EMD",
            "why.item1": "See what you are actually consuming. Automatic calculation of monthly kWh usage, for both Day and Night meter readings.",
            "why.item2": "Catch overcharges. Compare your meter readings against your bill and spot discrepancies before you pay.",
            "why.item3": "Understand your consumption trends. Interactive charts with monthly and yearly comparisons.",
            "why.item4": "Forecast your next bill. AI-powered consumption estimates, so there are no surprises.",
            "why.item5": "Generate reports in a single click. Export to PDF or CSV for your accountant, landlord, or personal records.",
            "how.title": "How it works",
            "how.step1": "Enter your Day and Night meter readings.",
            "how.step2": "Instantly view your kWh usage and charts.",
            "how.step3": "Check your bill and identify any discrepancies.",
            "how.step4": "Export your report.",
            "footer.rights": "All rights reserved.",
            "feature.day.title": "Day & Night Metering",
            "feature.day.text": "Full support for dual-zone meters with automatic calculation of kWh differences between readings.",
            "feature.analytics.title": "Interactive Analytics",
            "feature.analytics.text": "Compare monthly and annual electricity consumption with responsive Material charts and averages.",
            "feature.pdf.title": "Instant PDF Reports",
            "feature.pdf.text": "Export your complete meter reading history into clean, printable PDF reports with one click."
        },

        el: {
            "meta.title": "EMD | Υπολογισμός Κατανάλωσης Ρεύματος & Νυχτερινού (kWh)",
            "meta.description": "Καταχώρησε τις ενδείξεις ημέρας και νύχτας του μετρητή σου σε 30 δευτερόλεπτα. Υπολόγισε τις kWh, εντόπισε λάθη στους λογαριασμούς και κατέβασε PDF.",
            "meta.keywords": "υπολογισμός ρεύματος, νυχτερινό ρεύμα kwh, μέτρηση ρολογιού δεη, έλεγχος λογαριασμού ρεύματος",
            "nav.login": "Σύνδεση",
            "nav.dashboard": "Dashboard",
            "cookie.title": "Σεβόμαστε το απόρρητό σας",
            "cookie.text": "Χρησιμοποιούμε cookies ανώνυμων αναλυτικών στοιχείων για τη βελτίωση της EMD. Τα μη απαραίτητα cookies ενεργοποιούνται μόνο αν τα αποδεχτείτε.",
            "cookie.accept": "Αποδοχή",
            "cookie.reject": "Απόρριψη",
            "cookie.policy": "Πολιτική Cookies",
            "hero.badge": "Έξυπνη παρακολούθηση ενέργειας δύο ζωνών",
            "hero.title": "Καταγράψτε & αναλύστε την κατανάλωση ρεύματος",
            "hero.description": "Καταγράψτε τις μηνιαίες ενδείξεις ημέρας και νύχτας, εντοπίστε αποκλίσεις στο λογαριασμό και δείτε την μηνιαία και ετήσια κατανάλωση kWh σε ένα καθαρό dashboard.",
            "hero.dashboard": "Μετάβαση στο Dashboard",
            "hero.register": "Δωρεάν Εγγραφή",
            "hero.signin": "Σύνδεση στο Dashboard",
            "why.title": "Γιατί EMD",
            "why.item1": "Δείτε τι πραγματικά καταναλώνετε. Αυτόματος υπολογισμός της μηνιαίας κατανάλωσης σε kWh, για τις μετρήσεις Ημέρας και Νύχτας.",
            "why.item2": "Εντοπίστε υπερχρεώσεις. Συγκρίνετε τις μετρήσεις σας με τον λογαριασμό και εντοπίστε αποκλίσεις πριν πληρώσετε.",
            "why.item3": "Κατανοήστε τις τάσεις κατανάλωσής σας. Διαδραστικά γραφήματα με μηνιαίες και ετήσιες συγκρίσεις.",
            "why.item4": "Προβλέψτε τον επόμενο λογαριασμό σας. Εκτιμήσεις κατανάλωσης με τεχνητή νοημοσύνη, χωρίς εκπλήξεις.",
            "why.item5": "Δημιουργήστε αναφορές με ένα κλικ. Εξαγωγή σε PDF ή CSV για τον λογιστή, τον ιδιοκτήτη ή τα προσωπικά σας αρχεία.",
            "how.title": "Πώς λειτουργεί",
            "how.step1": "Καταχωρίστε τις μετρήσεις σας Ημέρας και Νύχτας.",
            "how.step2": "Δείτε αμέσως την κατανάλωσή σας σε kWh και τα γραφήματα.",
            "how.step3": "Ελέγξτε τον λογαριασμό σας και εντοπίστε τυχόν αποκλίσεις.",
            "how.step4": "Εξάγετε την αναφορά σας.",
            "footer.rights": "Με επιφύλαξη παντός δικαιώματος.",
            "feature.day.title": "Καταγραφή ημέρας & νύχτας",
            "feature.day.text": "Πλήρης υποστήριξη για μετρητές δύο ζωνών με αυτόματο υπολογισμό της διαφοράς kWh μεταξύ των ενδείξεων.",
            "feature.analytics.title": "Διαδραστικά analytics",
            "feature.analytics.text": "Συγκρίνετε τη μηνιαία και ετήσια κατανάλωση ρεύματος με responsive γραφήματα και μέσους όρους Material.",
            "feature.pdf.title": "Άμεσες αναφορές PDF",
            "feature.pdf.text": "Εξαγάγετε το πλήρες ιστορικό ενδείξεων σε καθαρές, εκτυπώσιμες αναφορές PDF με ένα κλικ."
        },

        de: {
            "meta.title": "EMD | Tag- & Nachtstromzähler & kWh-Verbrauch Tracker",
            "meta.description": "Erfassen Sie Ihre Tag- und Nachtzählerstände in 30 Sekunden. Berechnen Sie den monatlichen kWh-Verbrauch und erkennen Sie Abrechnungsfehler.",
            "meta.keywords": "Stromzähler Tracker, Tag Nacht Strom Rechner, Zweitarifzähler, Stromverbrauch Dashboard",
            "nav.login": "Anmelden",
            "nav.dashboard": "Dashboard",
            "cookie.title": "Wir respektieren Ihre Privatsphäre",
            "cookie.text": "Wir verwenden Cookies für anonyme Analysen zur Verbesserung von EMD. Nicht notwendige Cookies werden nur mit Ihrer Zustimmung gesetzt.",
            "cookie.accept": "Akzeptieren",
            "cookie.reject": "Ablehnen",
            "cookie.policy": "Cookie-Richtlinie",
            "hero.badge": "Intelligente Energieüberwachung für zwei Zonen",
            "hero.title": "Verfolgen und analysieren Sie Ihren Stromverbrauch",
            "hero.description": "Erfassen Sie monatliche Tag- und Nachtzählerstände, erkennen Sie Abrechnungsabweichungen und visualisieren Sie Ihren monatlichen und jährlichen kWh-Verbrauch in einem übersichtlichen Dashboard.",
            "hero.dashboard": "Zum Dashboard",
            "hero.register": "Kostenlos registrieren",
            "hero.signin": "Zum Dashboard anmelden",
            "why.title": "Warum EMD",
            "why.item1": "Sehen Sie, was Sie tatsächlich verbrauchen. Automatische Berechnung des monatlichen kWh-Verbrauchs, sowohl für die Tag- als auch für die Nachtzählerstände.",
            "why.item2": "Überhöhte Abrechnungen erkennen. Vergleichen Sie Ihre Zählerstände mit der Rechnung und entdecken Sie Abweichungen, bevor Sie bezahlen.",
            "why.item3": "Verbrauchstrends verstehen. Interaktive Diagramme mit monatlichen und jährlichen Vergleichen.",
            "why.item4": "Ihre nächste Rechnung vorhersagen. KI-gestützte Verbrauchsschätzungen, damit es keine unliebsamen Überraschungen gibt.",
            "why.item5": "Berichte mit einem Klick erstellen. Export als PDF oder CSV für Ihren Steuerberater, Vermieter oder Ihre persönlichen Unterlagen.",
            "how.title": "So funktioniert's",
            "how.step1": "Geben Sie Ihre Zählerstände für Tag und Nacht ein.",
            "how.step2": "Sehen Sie sofort Ihren kWh-Verbrauch und die Diagramme.",
            "how.step3": "Prüfen Sie Ihre Rechnung und erkennen Sie etwaige Abweichungen.",
            "how.step4": "Exportieren Sie Ihren Bericht.",
            "footer.rights": "Alle Rechte vorbehalten.",
            "feature.day.title": "Tag- & Nachtzählung",
            "feature.day.text": "Volle Unterstützung für Zweizonenzähler mit automatischer Berechnung der kWh-Differenzen zwischen den Ablesungen.",
            "feature.analytics.title": "Interaktive Analysen",
            "feature.analytics.text": "Vergleichen Sie den monatlichen und jährlichen Stromverbrauch mit responsiven Material-Diagrammen und Durchschnittswerten.",
            "feature.pdf.title": "Sofortige PDF-Berichte",
            "feature.pdf.text": "Exportieren Sie Ihren vollständigen Ableseverlauf mit einem Klick in saubere, druckbare PDF-Berichte."
        },

        he: {
            "meta.title": "EMD | מעקב וניתוח צריכת חשמל יום ולילה (kWh)",
            "meta.description": "רשום את קריאות המונה החודשיות שלך ביום ובלילה ב-30 שניות. חשב צריכת kWh, זהה חיובי יתר וייצא דוחות PDF.",
            "meta.keywords": "מעקב צריכת חשמל, מונה יום ולילה, חישוב kWh, בדיקת חשבון חשמל",
            "nav.login": "התחברות",
            "nav.dashboard": "לוח בקרה",
            "cookie.title": "אנחנו מכבדים את הפרטיות שלך",
            "cookie.text": "אנו משתמשים בעוגיות לניתוח אנונימי לשיפור EMD. עוגיות לא הכרחיות יופעלו רק אם תאשר.",
            "cookie.accept": "אישור",
            "cookie.reject": "דחייה",
            "cookie.policy": "מדיניות עוגיות",
            "hero.badge": "ניטור אנרגיה חכם דו-תעריפי",
            "hero.title": "עקוב ונתח את צריכת החשמל שלך",
            "hero.description": "רשום את קריאות המונה החודשיות שלך ביום ובלילה, זהה חריגות בחיובים והצג את צריכת ה-kWh החודשית והשנתית שלך בלוח בקרה נקי בעיצוב Material.",
            "hero.dashboard": "מעבר ללוח הבקרה",
            "hero.register": "הרשמה חינם",
            "hero.signin": "התחבר ללוח הבקרה",
            "why.title": "למה EMD",
            "why.item1": "ראו מה אתם צורכים בפועל. חישוב אוטומטי של צריכת ה-kWh החודשית, עבור קריאות מונה של יום ולילה.",
            "why.item2": "גלו חיובי יתר. השוו את קריאות המונה שלכם לחשבון ואתרו אי-התאמות לפני התשלום.",
            "why.item3": "הבינו את מגמות הצריכה שלכם. גרפים אינטראקטיביים עם השוואות חודשיות ושנתיות.",
            "why.item4": "חזו את החשבון הבא. הערכות צריכה מבוססות בינה מלאכותית, כך שאין הפתעות.",
            "why.item5": "הפיקו דוחות בלחיצה אחת. ייצוא ל-PDF או ל-CSV עבור רואה החשבון, בעל הבית או הרישומים האישיים שלכם.",
            "how.title": "איך זה עובד",
            "how.step1": "הזינו את קריאות המונה של יום ולילה.",
            "how.step2": "צפו מיד בצריכת ה-kWh ובגרפים שלכם.",
            "how.step3": "בדקו את החשבון ואתרו אי-התאמות.",
            "how.step4": "ייצאו את הדוח שלכם.",
            "footer.rights": "כל הזכויות שמורות.",
            "feature.day.title": "מדידת יום ולילה",
            "feature.day.text": "תמיכה מלאה במונים דו-אזוריים עם חישוב אוטומטי של הפרשי kWh בין הקריאות.",
            "feature.analytics.title": "ניתוח נתונים אינטראקטיבי",
            "feature.analytics.text": "השווה את צריכת החשמל החודשית והשנתית באמצעות גרפים רספונסיביים וממוצעים.",
            "feature.pdf.title": "דוחות PDF מיידיים",
            "feature.pdf.text": "ייצא את היסטוריית קריאות המונה המלאה שלך לדוחות PDF נקיים ומוכנים להדפסה בלחיצה אחת."
        },

        fr: {
            "meta.title": "EMD | Suivi Compteur Électrique Jour & Nuit et kWh",
            "meta.description": "Enregistrez vos relevés Jour & Nuit en 30 secondes. Calculez votre consommation en kWh, détectez les surfacturations et exportez en PDF.",
            "meta.keywords": "suivi compteur électrique, calcul kwh jour nuit, compteur bi-zone, consommation électricité",
            "nav.login": "Connexion",
            "nav.dashboard": "Tableau de bord",
            "cookie.title": "Nous respectons votre vie privée",
            "cookie.text": "Nous utilisons des cookies d'analyse anonymes pour améliorer EMD. Les cookies non essentiels ne sont activés que si vous les acceptez.",
            "cookie.accept": "Accepter",
            "cookie.reject": "Refuser",
            "cookie.policy": "Politique relative aux cookies",
            "hero.badge": "Suivi intelligent de l'énergie à double zone",
            "hero.title": "Suivez et analysez votre consommation d'électricité",
            "hero.description": "Enregistrez vos relevés mensuels de compteur Jour & Nuit, détectez les anomalies de facturation et visualisez votre consommation mensuelle et annuelle en kWh dans un tableau de bord Material épuré.",
            "hero.dashboard": "Accéder au tableau de bord",
            "hero.register": "Inscription gratuite",
            "hero.signin": "Se connecter au tableau de bord",
            "why.title": "Pourquoi EMD",
            "why.item1": "Voyez ce que vous consommez réellement. Calcul automatique de votre consommation mensuelle en kWh, pour les relevés jour et nuit.",
            "why.item2": "Détectez les surfacturations. Comparez vos relevés à votre facture et repérez les écarts avant de payer.",
            "why.item3": "Comprenez vos tendances de consommation. Graphiques interactifs avec comparaisons mensuelles et annuelles.",
            "why.item4": "Anticipez votre prochaine facture. Estimations de consommation par IA, sans mauvaise surprise.",
            "why.item5": "Générez des rapports en un clic. Export en PDF ou CSV pour votre comptable, votre propriétaire ou vos archives personnelles.",
            "how.title": "Comment ça marche",
            "how.step1": "Saisissez vos relevés de compteur jour et nuit.",
            "how.step2": "Visualisez immédiatement votre consommation en kWh et vos graphiques.",
            "how.step3": "Vérifiez votre facture et repérez les éventuels écarts.",
            "how.step4": "Exportez votre rapport.",
            "footer.rights": "Tous droits réservés.",
            "feature.day.title": "Comptage Jour & Nuit",
            "feature.day.text": "Prise en charge complète des compteurs à double zone avec calcul automatique des écarts en kWh entre les relevés.",
            "feature.analytics.title": "Analyses interactives",
            "feature.analytics.text": "Comparez votre consommation d'électricité mensuelle et annuelle grâce à des graphiques Material réactifs et des moyennes.",
            "feature.pdf.title": "Rapports PDF instantanés",
            "feature.pdf.text": "Exportez l'intégralité de votre historique de relevés dans des rapports PDF épurés et imprimables en un clic."
        },

        es: {
            "meta.title": "EMD | Control de Contador Eléctrico Día y Noche y kWh",
            "meta.description": "Registre sus lecturas de Día y Noche en 30 segundos. Calcule su consumo en kWh, detecte cobros excesivos y exporte informes PDF.",
            "meta.keywords": "control contador eléctrico, calculadora kwh día noche, tarifa bihoraria, consumo eléctrico",
            "nav.login": "Iniciar sesión",
            "nav.dashboard": "Panel",
            "cookie.title": "Valoramos su privacidad",
            "cookie.text": "Utilizamos cookies de análisis anónimo para mejorar EMD. Las cookies no esenciales solo se activan si las acepta.",
            "cookie.accept": "Aceptar",
            "cookie.reject": "Rechazar",
            "cookie.policy": "Política de cookies",
            "hero.badge": "Monitorización inteligente de energía de doble zona",
            "hero.title": "Controle y analice su consumo eléctrico",
            "hero.description": "Registre sus lecturas mensuales del contador Día y Noche, detecte discrepancias en la facturación y visualice su consumo mensual y anual en kWh en un panel Material claro.",
            "hero.dashboard": "Ir al panel",
            "hero.register": "Registro gratuito",
            "hero.signin": "Iniciar sesión en el panel",
            "why.title": "Por qué EMD",
            "why.item1": "Vea lo que realmente consume. Cálculo automático del consumo mensual en kWh, tanto para las lecturas de día como de noche.",
            "why.item2": "Detecte cobros excesivos. Compare sus lecturas con su factura y detecte discrepancias antes de pagar.",
            "why.item3": "Entienda sus tendencias de consumo. Gráficos interactivos con comparaciones mensuales y anuales.",
            "why.item4": "Prevea su próxima factura. Estimaciones de consumo con IA, para que no haya sorpresas.",
            "why.item5": "Genere informes con un solo clic. Exporte a PDF o CSV para su contable, su casero o sus registros personales.",
            "how.title": "Cómo funciona",
            "how.step1": "Introduzca sus lecturas del contador de día y de noche.",
            "how.step2": "Vea al instante su consumo en kWh y sus gráficos.",
            "how.step3": "Revise su factura e identifique cualquier discrepancia.",
            "how.step4": "Exporte su informe.",
            "footer.rights": "Todos los derechos reservados.",
            "feature.day.title": "Medición Día y Noche",
            "feature.day.text": "Compatibilidad total con contadores de doble zona y cálculo automático de las diferencias de kWh entre lecturas.",
            "feature.analytics.title": "Análisis interactivo",
            "feature.analytics.text": "Compare su consumo eléctrico mensual y anual con gráficos Material adaptables y promedios.",
            "feature.pdf.title": "Informes PDF instantáneos",
            "feature.pdf.text": "Exporte todo su historial de lecturas a informes PDF limpios e imprimibles con un solo clic."
        }
    };

    const BASE_URL = 'https://hauhet.app';
    const STORAGE_KEY = 'emd-lang';
    const OG_LOCALES = { en: 'en_US', el: 'el_GR', de: 'de_DE', he: 'he_IL', fr: 'fr_FR', es: 'es_ES' };

    const PAGE = (document.body && document.body.dataset.page) || 'home';
    const PAGE_FILES = { home: '', faq: 'faq.php', aff: 'affiliate.php', provider: 'provider.php' };
    const META_PREFIX = (PAGE === 'home') ? 'meta' : PAGE + '.meta';

    function isSupported(lang) {
        return Object.prototype.hasOwnProperty.call(translations, lang);
    }

    function t(lang, key) {
        const dict = translations[lang] || {};
        return dict[key] !== undefined ? dict[key] : translations.en[key];
    }

    function pageUrlFor(lang) {
        const file = PAGE_FILES[PAGE] || '';
        const base = file ? BASE_URL + '/' + file : BASE_URL;
        return lang === 'en' ? base : base + '?lang=' + encodeURIComponent(lang);
    }

    function setMetaTag(attrName, attrValue, content) {
        if (!content) return;
        let tag = document.querySelector('meta[' + attrName + '="' + attrValue + '"]');
        if (!tag) {
            tag = document.createElement('meta');
            tag.setAttribute(attrName, attrValue);
            document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
    }

    function updateJsonLd(lang) {
        const schema = {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            'name': t(lang, 'meta.title'),
            'applicationCategory': 'UtilitiesApplication',
            'operatingSystem': 'Web',
            'url': pageUrlFor(lang),
            'inLanguage': lang,
            'description': t(lang, 'meta.description'),
            'author': { '@type': 'Organization', 'name': 'HauHet', 'url': 'https://hauhet.app/' },
            'isAccessibleForFree': true
        };

        let script = document.getElementById('dynamic-json-ld');
        if (!script) {
            script = document.createElement('script');
            script.id = 'dynamic-json-ld';
            script.type = 'application/ld+json';
            document.head.appendChild(script);
        }
        script.textContent = JSON.stringify(schema);
    }

    function applyLanguage(lang) {
        if (!isSupported(lang)) lang = 'en';

        // 1. Page text
        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            const text = t(lang, element.dataset.i18n);
            if (text !== undefined) element.textContent = text;
        });

        // 2. Title, meta tags, Open Graph and Twitter cards
        const title = t(lang, META_PREFIX + '.title');
        const desc = t(lang, META_PREFIX + '.description');
        const keywords = t(lang, META_PREFIX + '.keywords');
        const pageUrl = pageUrlFor(lang);

        if (title) document.title = title;
        setMetaTag('name', 'description', desc);
        setMetaTag('name', 'keywords', keywords);

        setMetaTag('property', 'og:title', title);
        setMetaTag('property', 'og:description', desc);
        setMetaTag('property', 'og:url', pageUrl);
        setMetaTag('property', 'og:locale', OG_LOCALES[lang]);

        setMetaTag('name', 'twitter:title', title);
        setMetaTag('name', 'twitter:description', desc);

        // 3. Canonical link
        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) canonical.setAttribute('href', pageUrl);

        // 4. Structured data (home page only)
        if (PAGE === 'home') updateJsonLd(lang);

        // 5. Document language and direction (RTL for Hebrew)
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'he') ? 'rtl' : 'ltr';

        // 6. Update internal links (?lang=...)
        document.querySelectorAll('a[href^="register.php"], a[href^="login.php"], a[href^="index.php"]').forEach(function (link) {
            const url = new URL(link.getAttribute('href'), window.location.origin);
            if (lang === 'en') {
                url.searchParams.delete('lang');
            } else {
                url.searchParams.set('lang', lang);
            }
            link.setAttribute('href', url.pathname.replace(/^\//, '') + url.search);
        });

        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) languageSelect.value = lang;

        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
    }

    const urlLang = new URLSearchParams(window.location.search).get('lang');
    let savedLang = null;
    try { savedLang = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage unavailable */ }

    const initialLang = (urlLang && isSupported(urlLang)) ? urlLang
        : (savedLang && isSupported(savedLang)) ? savedLang
        : 'en';

    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', function () {
            applyLanguage(this.value);

            const url = new URL(window.location.href);
            if (this.value === 'en') {
                url.searchParams.delete('lang');
            } else {
                url.searchParams.set('lang', this.value);
            }
            window.history.replaceState({}, '', url);
        });
    }

    applyLanguage(initialLang);
});

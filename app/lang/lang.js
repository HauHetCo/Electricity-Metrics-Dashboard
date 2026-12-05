document.addEventListener('DOMContentLoaded', function () {
    const translations = {
        en: {
            "hero.badge": "Smart Dual-Zone Energy Monitoring",
            "hero.title": "Track & Analyze Your Electricity Consumption",
            "hero.description": "Register your monthly Day & Night meter readings, detect billing discrepancies, and visualize your monthly and yearly kWh usage in a clean Material 3 dashboard.",
            "hero.dashboard": "Go to Dashboard",
            "hero.demo": "Try Live Demo",
            "hero.signin": "Sign In to Dashboard",

            "feature.day.title": "Day & Night Metering",
            "feature.day.text": "Full support for dual-zone meters with automatic calculation of kWh differences between readings.",
            "feature.analytics.title": "Interactive Analytics",
            "feature.analytics.text": "Compare monthly and annual electricity consumption with responsive Material 3 charts and averages.",
            "feature.pdf.title": "Instant PDF Reports",
            "feature.pdf.text": "Export your complete meter reading history into clean, printable PDF reports with one click.",

            "pricing.title": "Choose your package for EMD v2.0",
            "pricing.description": "Explore the live demo with sample data or unlock full lifetime access for your real meters with a single one-time payment.",

            "demo.title": "Demo",
            "demo.description": "Try EMD v2.0 and easily monitor your home's electricity consumption before you buy.",
            "demo.priceNote": "/ instant preview",
            "demo.button": "Try Free Demo",
            "demo.includes": "Includes:",
            "demo.feature1": "Day & Night metering registration (Bi-zonal tariff)",
            "demo.feature2": "Automatic calculation of kWh difference per month",
            "demo.feature3": "Basic monthly consumption charts",
            "demo.feature4": "Management of up to 1 flow meter",
            "demo.feature5": "Measurement history up to 24 months",

            "pro.badge": "Full Version • Lifetime",
            "pro.title": "Pro",
            "pro.description": "Comprehensive consumption control, billing deviation detection, and PDF reports for individuals & professionals.",
            "pro.priceNote": "/ One-Time Payment lifetime",
            "pro.paymentNote": "Secure checkout via Stripe. No recurring fees.",
            "pro.button": "Get PRO Lifetime — €10",
            "pro.includes": "All the features of the Demo, plus:",
            "pro.feature1": "Identification of billing discrepancies & overcharges",
            "pro.feature2": "Interactive analytical charts (Monthly & Yearly comparison)",
            "pro.feature3": "AI Estimated consumption forecast",
            "pro.feature4": "Export printable PDF & CSV reports with 1 click",
            "pro.feature5": "Unlimited kWh entry & measurement history",
            "pro.feature6": "All future updates & priority technical support included",

            "payment.secure": "Secure payment with:",
            "footer.rights": "All rights reserved.",
			
			"links.legal": "Legal",
            "links.privacy": "Privacy Policy",
            "links.vulnerability": "Vulnerability Reporting Policy",
            "links.cookies": "Cookie Policy",

            "links.product": "Product",
            "links.pricing": "Pricing",
            "links.demo": "Live Demo",
            "links.login": "Login",

            "links.support": "Support",
            "links.faq": "FAQ",
            "links.contact": "Contact Us"
        },

        el: {
            "hero.badge": "Έξυπνη παρακολούθηση ενέργειας δύο ζωνών",
            "hero.title": "Καταγράψτε & αναλύστε την κατανάλωση ρεύματος",
            "hero.description": "Καταγράψτε τις μηνιαίες ενδείξεις ημέρας και νύχτας, εντοπίστε αποκλίσεις στο λογαριασμό και δείτε την μηνιαία και ετήσια κατανάλωση kWh σε ένα καθαρό dashboard.",
            "hero.dashboard": "Μετάβαση στο Dashboard",
            "hero.demo": "Δοκιμάστε το Live Demo",
            "hero.signin": "Σύνδεση στο Dashboard",

            "feature.day.title": "Καταγραφή ημέρας & νύχτας",
            "feature.day.text": "Πλήρης υποστήριξη για μετρητές δύο ζωνών με αυτόματο υπολογισμό της διαφοράς kWh μεταξύ των ενδείξεων.",
            "feature.analytics.title": "Διαδραστικά analytics",
            "feature.analytics.text": "Συγκρίνετε τη μηνιαία και ετήσια κατανάλωση ρεύματος με responsive γραφήματα και μέσους όρους Material 3.",
            "feature.pdf.title": "Άμεσες αναφορές PDF",
            "feature.pdf.text": "Εξαγάγετε το πλήρες ιστορικό ενδείξεων σε καθαρές, εκτυπώσιμες αναφορές PDF με ένα κλικ.",

            "pricing.title": "Επιλέξτε το πακέτο σας για το EMD v2.0",
            "pricing.description": "Δοκιμάστε το live demo με δείγματα δεδομένων ή αποκτήστε πλήρη μόνιμη πρόσβαση για τους πραγματικούς μετρητές σας με μία εφάπαξ πληρωμή.",

            "demo.title": "Demo",
            "demo.description": "Δοκιμάστε το EMD v2.0 και παρακολουθήστε εύκολα την κατανάλωση ρεύματος του σπιτιού σας πριν την αγορά.",
            "demo.priceNote": "/ άμεση προεπισκόπηση",
            "demo.button": "Δοκιμάστε το δωρεάν Demo",
            "demo.includes": "Περιλαμβάνει:",
            "demo.feature1": "Καταγραφή ενδείξεων ημέρας & νύχτας (διζωνικός τιμολόγιος)",
            "demo.feature2": "Αυτόματος υπολογισμός διαφοράς kWh ανά μήνα",
            "demo.feature3": "Βασικά γραφήματα μηνιαίας κατανάλωσης",
            "demo.feature4": "Διαχείριση έως 1 μετρητή ροής",
            "demo.feature5": "Ιστορικό μετρήσεων έως 24 μήνες",

            "pro.badge": "Πλήρης έκδοση • Lifetime",
            "pro.title": "Pro",
            "pro.description": "Πλήρης έλεγχος κατανάλωσης, εντοπισμός αποκλίσεων λογαριασμού και αναφορές PDF για ιδιώτες & επαγγελματίες.",
            "pro.priceNote": "/ Εφάπαξ πληρωμή lifetime",
            "pro.paymentNote": "Ασφαλής πληρωμή μέσω Stripe. Χωρίς επαναλαμβανόμενες χρεώσεις.",
            "pro.button": "Αποκτήστε το PRO Lifetime — €10",
            "pro.includes": "Όλα τα χαρακτηριστικά του Demo, επιπλέον:",
            "pro.feature1": "Εντοπισμός αποκλίσεων λογαριασμού & υπερχρεώσεων",
            "pro.feature2": "Διαδραστικά αναλυτικά γραφήματα (μηνιαία & ετήσια σύγκριση)",
            "pro.feature3": "Εκτίμηση μελλοντικής κατανάλωσης με AI",
            "pro.feature4": "Εξαγωγή εκτυπώσιμων αναφορών PDF & CSV με 1 κλικ",
            "pro.feature5": "Απεριόριστη καταχώρηση kWh & ιστορικό μετρήσεων",
            "pro.feature6": "Όλες οι μελλοντικές ενημερώσεις & προτεραιότητα στην τεχνική υποστήριξη",

            "payment.secure": "Ασφαλής πληρωμή με:",
            "footer.rights": "Με επιφύλαξη παντός δικαιώματος.",
			
			"links.legal": "Νομικά",
            "links.privacy": "Πολιτική Απορρήτου",
            "links.vulnerability": "Πολιτική αναφοράς ευπαθειών",
            "links.cookies": "Πολιτική Cookies",

            "links.product": "Προϊόν",
            "links.pricing": "Τιμοκατάλογος",
            "links.demo": "Δωρεάν Demo",
            "links.login": "Σύνδεση",

            "links.support": "Υποστήριξη",
            "links.faq": "Συχνές Ερωτήσεις",
            "links.contact": "Επικοινωνία"
        },

        de: {
            "hero.badge": "Intelligente Energieüberwachung für zwei Zonen",
            "hero.title": "Verfolgen und analysieren Sie Ihren Stromverbrauch",
            "hero.description": "Erfassen Sie monatliche Tag- und Nachtzählerstände, erkennen Sie Abrechnungsabweichungen und visualisieren Sie Ihren monatlichen und jährlichen kWh-Verbrauch in einem übersichtlichen Dashboard.",
            "hero.dashboard": "Zum Dashboard",
            "hero.demo": "Live-Demo testen",
            "hero.signin": "Zum Dashboard anmelden",

            "feature.day.title": "Tag- & Nachtzählung",
            "feature.day.text": "Volle Unterstützung für Zweizonenzähler mit automatischer Berechnung der kWh-Differenzen zwischen den Ablesungen.",
            "feature.analytics.title": "Interaktive Analysen",
            "feature.analytics.text": "Vergleichen Sie den monatlichen und jährlichen Stromverbrauch mit responsiven Material-3-Diagrammen und Durchschnittswerten.",
            "feature.pdf.title": "Sofortige PDF-Berichte",
            "feature.pdf.text": "Exportieren Sie Ihren vollständigen Ableseverlauf mit einem Klick in saubere, druckbare PDF-Berichte.",

            "pricing.title": "Wählen Sie Ihr Paket für EMD v2.0",
            "pricing.description": "Testen Sie die Live-Demo mit Beispieldaten oder schalten Sie den vollständigen lebenslangen Zugriff für Ihre realen Zähler mit einer einmaligen Zahlung frei.",

            "demo.title": "Demo",
            "demo.description": "Testen Sie EMD v2.0 und überwachen Sie den Stromverbrauch Ihres Hauses ganz einfach, bevor Sie kaufen.",
            "demo.priceNote": "/ sofortige Vorschau",
            "demo.button": "Kostenlose Demo testen",
            "demo.includes": "Enthalten:",
            "demo.feature1": "Erfassung von Tag- und Nachtzählerständen (Zweizonentarif)",
            "demo.feature2": "Automatische Berechnung der monatlichen kWh-Differenz",
            "demo.feature3": "Grundlegende Diagramme zum monatlichen Verbrauch",
            "demo.feature4": "Verwaltung von bis zu 1 Durchflusszähler",
            "demo.feature5": "Messhistorie bis zu 24 Monate",

            "pro.badge": "Vollversion • Lebenslang",
            "pro.title": "Pro",
            "pro.description": "Umfassende Verbrauchskontrolle, Erkennung von Abrechnungsabweichungen und PDF-Berichte für Privatpersonen & Unternehmen.",
            "pro.priceNote": "/ Einmalzahlung, lebenslang",
            "pro.paymentNote": "Sicherer Checkout über Stripe. Keine wiederkehrenden Gebühren.",
            "pro.button": "PRO Lifetime erhalten — €10",
            "pro.includes": "Alle Funktionen der Demo, plus:",
            "pro.feature1": "Erkennung von Abrechnungsabweichungen & Übergebühren",
            "pro.feature2": "Interaktive Analyse-Diagramme (monatlicher & jährlicher Vergleich)",
            "pro.feature3": "KI-gestützte Schätzung des künftigen Verbrauchs",
            "pro.feature4": "Export druckbarer PDF- & CSV-Berichte mit einem Klick",
            "pro.feature5": "Unbegrenzte kWh-Eingabe & Messhistorie",
            "pro.feature6": "Alle künftigen Updates & prioritärer technischer Support",

            "payment.secure": "Sichere Zahlung mit:",
            "footer.rights": "Alle Rechte vorbehalten.",
			
			"links.legal": "Rechtliches",
            "links.privacy": "Datenschutzerklärung",
            "links.vulnerability": "Richtlinie zur Meldung von Sicherheitslücken",
            "links.cookies": "Cookie-Richtlinie",

            "links.product": "Produkt",
            "links.pricing": "Preise",
            "links.demo": "Live-Demo",
            "links.login": "Anmelden",

            "links.support": "Support",
            "links.faq": "Häufige Fragen",
            "links.contact": "Kontakt"
        },
		
	    he: {
            "hero.badge": "ניטור אנרגיה חכם דו-תעריפי",
            "hero.title": "עקוב ונתח את צריכת החשמל שלך",
            "hero.description": "רשום את קריאות המונה החודשיות שלך ביום ובלילה, זהה חריגות בחיובים והצג את צריכת ה-kWh החודשית והשנתית שלך בלוח בקרה נקי בעיצוב Material 3.",
            "hero.dashboard": "מעבר ללוח הבקרה",
            "hero.demo": "נסה הדגמה חיה",
            "hero.signin": "התחבר ללוח הבקרה",

            "feature.day.title": "מדידת יום ולילה",
            "feature.day.text": "תמיכה מלאה במונים דו-אזוריים עם חישוב אוטומטי של הפרשי kWh בין הקריאות.",
            "feature.analytics.title": "ניתוח נתונים אינטראקטיבי",
            "feature.analytics.text": "השווה את צריכת החשמל החודשית והשנתית באמצעות גרפים רספונסיביים וממוצעים.",
            "feature.pdf.title": "דוחות PDF מיידיים",
            "feature.pdf.text": "ייצא את היסטוריית קריאות המונה המלאה שלך לדוחות PDF נקיים ומוכנים להדפסה בלחיצה אחת.",

            "pricing.title": "בחר את החבילה שלך עבור EMD v2.0",
            "pricing.description": "התנסה בהדגמה החיה עם נתונים לדוגמה או פתח גישה מלאה לכל החיים עבור המונים האמיתיים שלך בתשלום חד-פעמי.",

            "demo.title": "הדגמה (Demo)",
            "demo.description": "נסה את EMD v2.0 ועקוב בקלות אחר צריכת החשמל הביתית שלך לפני הרכישה.",
            "demo.priceNote": "/ תצוגה מקדימה מיידית",
            "demo.button": "נסה הדגמה חינם",
            "demo.includes": "כולל:",
            "demo.feature1": "רישום מדידות יום ולילה (תעריף דו-אזורי)",
            "demo.feature2": "חישוב אוטומטי של הפרש kWh לחודש",
            "demo.feature3": "גרפים בסיסיים של צריכה חודשית",
            "demo.feature4": "ניהול של עד מונה זרימה אחד",
            "demo.feature5": "היסטוריית מדידות עד 24 חודשים",

            "pro.badge": "גרסה מלאה • לכל החיים",
            "pro.title": "Pro",
            "pro.description": "בקרת צריכה מקיפה, זיהוי חריגות בחיוב ודוחות PDF לאנשים פרטיים ולאנשי מקצוע.",
            "pro.priceNote": "/ תשלום חד-פעמי לכל החיים",
            "pro.paymentNote": "תשלום מאובטח דרך Stripe. ללא דמי מנוי חוזרים.",
            "pro.button": "קבל PRO לכל החיים — €10",
            "pro.includes": "כל התכונות של גרסת ההדגמה, ובנוסף:",
            "pro.feature1": "זיהוי חריגות בחיוב וחיובי יתר",
            "pro.feature2": "גרפים אנליטיים אינטראקטיביים (השוואה חודשית ושנתית)",
            "pro.feature3": "תחזית צריכה משוערת מבוססת בינה מלאכותית (AI)",
            "pro.feature4": "ייצוא דוחות PDF ו-CSV להדפסה בלחיצה אחת",
            "pro.feature5": "הזנת kWh והיסטוריית מדידות ללא הגבלה",
            "pro.feature6": "כל העדכונים העתידיים ותמיכה טכנית בעדיפות עליונה",

            "payment.secure": "תשלום מאובטח באמצעות:",
            "footer.rights": "כל הזכויות שמורות.",

            "links.legal": "משפטי",
            "links.privacy": "מדיניות פרטיות",
            "links.vulnerability": "מדיניות דיווח על פגיעויות",
            "links.cookies": "מדיניות עוגיות (Cookies)",

            "links.product": "מוצר",
            "links.pricing": "תמחור",
            "links.demo": "הדגמה חיה",
            "links.login": "התחברות",

            "links.support": "תמיכה",
            "links.faq": "שאלות נפוצות",
            "links.contact": "צור קשר"
        }

    };

    const languageSelect = document.getElementById('languageSelect');
    let currentLang = localStorage.getItem('emd-lang') || 'en';

    function applyLanguage(lang) {
        if (!translations[lang]) {
            lang = 'en';
        }

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            const key = element.dataset.i18n;
            const text = translations[lang][key];

            if (text !== undefined) {
                element.textContent = text;
            }
        });

        document.documentElement.lang = lang;
        languageSelect.value = lang;
        localStorage.setItem('emd-lang', lang);
    }

    languageSelect.addEventListener('change', function () {
        applyLanguage(this.value);
    });
	
	document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'he') ? 'rtl' : 'ltr';

    applyLanguage(currentLang);
});// JavaScript Document
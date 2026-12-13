document.addEventListener('DOMContentLoaded', function () {
    const translations = {
        en: {
            "hero.badge": "Smart Dual-Zone Energy Monitoring",
            "hero.title": "Track & Analyze Your Electricity Consumption",
            "hero.description": "Register your monthly Day & Night meter readings, detect billing discrepancies, and visualize your monthly and yearly kWh usage in a clean Material dashboard.",
            "hero.dashboard": "Go to Dashboard",
            "hero.demo": "Try Live Demo",
            "hero.signin": "Sign In to Dashboard",
			
			"providers.badge": "Electricity Providers",
            "providers.title": "Find the right provider",
            "providers.description": "Select a provider from the list and fill in your details to express your interest.",
            "providers.cta": "Find the right provider",
			
			"provider.meta.title": "Electricity Providers | EMD - Electricity Metrics Dashboard",
            "providers.badge": "Electricity Providers",
            "providers.title": "Find the right provider",
            "providers.description": "Select a provider from the list and fill in your details to express your interest.",
            "providers.cta": "Find the right provider",

            "provider.list.dei": "PPC (ΔΕΗ)",
            "provider.list.heron": "Heron",
            "provider.list.protergia": "Protergia",
            "provider.list.elpedison": "Elpedison",
            "provider.list.volton": "Volton",
            "provider.list.other": "Other provider",

            "provider.err.provider": "Please select a provider from the list.",
            "provider.err.name": "Full name is required.",
            "provider.err.email": "Please enter a valid email address.",
            "provider.err.phone": "The phone number is not valid.",

            "provider.alert.successTitle": "Thank you!",
            "provider.alert.successText": "Your interest request has been sent successfully. We will contact you shortly.",
            "provider.alert.fixErrors": "Please fix the following:",
            "provider.alert.errorTitle": "Something went wrong.",
            "provider.alert.errorText": "Please try again later.",

            "provider.selector.title": "Select Provider",
            "provider.selector.label": "Electricity provider",
            "provider.selector.placeholder": "-- Select a provider --",
            "provider.selector.hint": "The form will appear once you select a provider.",

            "provider.form.title": "Express interest for",
            "provider.form.name": "Full Name",
            "provider.form.email": "Email",
            "provider.form.phone": "Phone",
            "provider.form.area": "Area / Municipality",
            "provider.form.consumption": "Average monthly consumption (kWh)",
            "provider.form.message": "Message (optional)",
            "provider.form.submit": "Submit",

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
            "links.contact": "Contact Us",

            "feature.day.title": "Day & Night Metering",
            "feature.day.text": "Full support for dual-zone meters with automatic calculation of kWh differences between readings.",
            "feature.analytics.title": "Interactive Analytics",
            "feature.analytics.text": "Compare monthly and annual electricity consumption with responsive Material charts and averages.",
            "feature.pdf.title": "Instant PDF Reports",
            "feature.pdf.text": "Export your complete meter reading history into clean, printable PDF reports with one click.",

            "pricing.title": "Choose your package for EMD v2.1",
            "pricing.description": "Explore the live demo with sample data or unlock full lifetime access for your real meters with a single one-time payment.",

            "demo.title": "Demo",
            "demo.description": "Try EMD v2.1 and easily monitor your home's electricity consumption before you buy.",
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
            "links.contact": "Contact Us",

            "faq.badge": "Help Center & Documentation",
            "faq.title": "Frequently Asked Questions",
            "faq.description": "Everything you need to know about EMD, dual-zone Day & Night metering, AI consumption forecasts, billing discrepancy checks, and Lifetime PRO access.",
            "faq.q1.title": "What is EMD  and how does it work?",
            "faq.q1.answer": "EMD (Electricity Metrics Dashboard) is a smart energy monitoring web application built with a clean Material interface. You simply enter your monthly meter readings, and the system automatically calculates your kWh consumption differences, tracks monthly and yearly trends, and helps you maintain full control over your electricity usage.",
            "faq.q2.title": "Does it support Day & Night (bi-zonal) electricity meters?",
            "faq.q2.answer": "Yes. Both the Free Demo and the PRO version offer full support for dual-zone (Day & Night) tariffs, automatically separating and calculating kWh consumption for each zone between consecutive readings.",
            "faq.q3.title": "How does billing discrepancy and overcharge detection work?",
            "faq.q3.answer": "In the PRO version, EMD compares your actual recorded kWh usage against expected consumption patterns and billed figures. This makes it easy to spot unusual spikes, estimated bill errors, or potential overcharges from your electricity provider immediately.",
            "faq.q4.title": "What is the AI Estimated Consumption Forecast?",
            "faq.q4.answer": "Available in the PRO plan, the AI forecasting engine analyzes your historical monthly and seasonal kWh data to project your upcoming electricity consumption, helping you plan ahead and avoid unexpected utility bills.",
            "faq.q5.title": "Can I export my readings and analytics to PDF or CSV?",
            "faq.q5.answer": "Yes. With one click in the PRO dashboard, you can export your complete meter reading history and analytical summaries into clean, printable PDF reports or raw CSV files for accounting, tax records, or personal archiving.",
            "faq.q6.title": "What is the difference between the Free Demo and the PRO version?",
            "faq.q6.answer": "The Free Demo (€0) lets you preview Day & Night metering, automatic monthly kWh calculation, basic charts, 1 flow meter, and up to 24 months of history. The PRO version unlocks unlimited kWh entries & history, billing discrepancy detection, interactive Monthly & Yearly comparison charts, AI consumption forecasts, 1-click PDF & CSV exports, and all future updates with priority support.",
            "faq.q7.title": "Is the PRO plan a subscription or a one-time payment?",
            "faq.q7.answer": "It is a single one-time payment of €10 for lifetime access. There are no monthly or annual recurring fees, and all future updates to EMD are included at no extra cost.",
            "faq.q8.title": "How are payments processed and is my data secure?",
            "faq.q8.answer": "All checkout transactions are securely processed via Stripe—we never store your credit card details. Your account and meter data are protected in accordance with our strict Privacy and Vulnerability Reporting Policies.",
            "faq.cta.title": "Ready to take control of your electricity consumption?",
            "faq.cta.description": "Test the live demo for free or unlock lifetime PRO access today."
        },

        el: {
            "hero.badge": "Έξυπνη παρακολούθηση ενέργειας δύο ζωνών",
            "hero.title": "Καταγράψτε & αναλύστε την κατανάλωση ρεύματος",
            "hero.description": "Καταγράψτε τις μηνιαίες ενδείξεις ημέρας και νύχτας, εντοπίστε αποκλίσεις στο λογαριασμό και δείτε την μηνιαία και ετήσια κατανάλωση kWh σε ένα καθαρό dashboard.",
            "hero.dashboard": "Μετάβαση στο Dashboard",
            "hero.demo": "Δοκιμάστε το Live Demo",
            "hero.signin": "Σύνδεση στο Dashboard",
			
			"providers.badge": "Πάροχοι Ηλεκτρικής Ενέργειας",
            "providers.title": "Βρείτε τον κατάλληλο πάροχο",
            "providers.description": "Επιλέξτε πάροχο από τη λίστα και συμπληρώστε τα στοιχεία σας για να εκδηλώσετε ενδιαφέρον.",
            "providers.cta": "Βρείτε τον κατάλληλο πάροχο",
			
		    "provider.meta.title": "Πάροχοι Ηλεκτρικής Ενέργειας | EMD - Electricity Metrics Dashboard",
            "providers.badge": "Πάροχοι Ηλεκτρικής Ενέργειας",
            "providers.title": "Βρείτε τον κατάλληλο πάροχο",
            "providers.description": "Επιλέξτε πάροχο από τη λίστα και συμπληρώστε τα στοιχεία σας για να εκδηλώσετε ενδιαφέρον.",
            "providers.cta": "Βρείτε τον κατάλληλο πάροχο",

            "provider.list.dei": "ΔΕΗ",
            "provider.list.heron": "Heron",
            "provider.list.protergia": "Protergia",
            "provider.list.elpedison": "Elpedison",
            "provider.list.volton": "Volton",
            "provider.list.other": "Άλλος πάροχος",

            "provider.err.provider": "Παρακαλώ επιλέξτε έναν πάροχο από τη λίστα.",
            "provider.err.name": "Το ονοματεπώνυμο είναι υποχρεωτικό.",
            "provider.err.email": "Εισάγετε έγκυρο email.",
            "provider.err.phone": "Ο τηλεφωνικός αριθμός δεν είναι έγκυρος.",

            "provider.alert.successTitle": "Ευχαριστούμε!",
            "provider.alert.successText": "Η αίτηση ενδιαφέροντός σας στάλθηκε επιτυχώς. Θα επικοινωνήσουμε μαζί σας σύντομα.",
            "provider.alert.fixErrors": "Διορθώστε τα παρακάτω:",
            "provider.alert.errorTitle": "Κάτι πήγε στραβά.",
            "provider.alert.errorText": "Παρακαλώ δοκιμάστε ξανά αργότερα.",

            "provider.selector.title": "Επιλογή παρόχου",
            "provider.selector.label": "Πάροχος ηλεκτρικής ενέργειας",
            "provider.selector.placeholder": "-- Επιλέξτε πάροχο --",
            "provider.selector.hint": "Η φόρμα εμφανίζεται μόλις επιλέξετε πάροχο.",

            "provider.form.title": "Εκδήλωση ενδιαφέροντος για",
            "provider.form.name": "Ονοματεπώνυμο",
            "provider.form.email": "Email",
            "provider.form.phone": "Τηλέφωνο",
            "provider.form.area": "Περιοχή / Δήμος",
            "provider.form.consumption": "Μέση μηνιαία κατανάλωση (kWh)",
            "provider.form.message": "Μήνυμα (προαιρετικό)",
            "provider.form.submit": "Αποστολή",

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
            "links.contact": "Επικοινωνία",

            "feature.day.title": "Καταγραφή ημέρας & νύχτας",
            "feature.day.text": "Πλήρης υποστήριξη για μετρητές δύο ζωνών με αυτόματο υπολογισμό της διαφοράς kWh μεταξύ των ενδείξεων.",
            "feature.analytics.title": "Διαδραστικά analytics",
            "feature.analytics.text": "Συγκρίνετε τη μηνιαία και ετήσια κατανάλωση ρεύματος με responsive γραφήματα και μέσους όρους Material.",
            "feature.pdf.title": "Άμεσες αναφορές PDF",
            "feature.pdf.text": "Εξαγάγετε το πλήρες ιστορικό ενδείξεων σε καθαρές, εκτυπώσιμες αναφορές PDF με ένα κλικ.",

            "pricing.title": "Επιλέξτε το πακέτο σας για το EMD v2.1",
            "pricing.description": "Δοκιμάστε το live demo με δείγματα δεδομένων ή αποκτήστε πλήρη μόνιμη πρόσβαση για τους πραγματικούς μετρητές σας με μία εφάπαξ πληρωμή.",

            "demo.title": "Demo",
            "demo.description": "Δοκιμάστε το EMD v2.1 και παρακολουθήστε εύκολα την κατανάλωση ρεύματος του σπιτιού σας πριν την αγορά.",
            "demo.priceNote": "/ άμεση προεπισκόπηση",
            "demo.button": "Δοκιμάστε το δωρεάν Demo",
            "demo.includes": "Περιλαμβάνει:",
            "demo.feature1": "Καταγραφή ενδείξεων ημέρας & νύχτας (διζωνικό τιμολόγιο)",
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
            "links.contact": "Επικοινωνία",

            "faq.badge": "Κέντρο Βοήθειας & Τεκμηρίωση",
            "faq.title": "Συχνές Ερωτήσεις (FAQ)",
            "faq.description": "Όλα όσα πρέπει να γνωρίζετε για το EMD, τη διζωνική καταγραφή Ημέρας & Νύχτας, τις προβλέψεις AI, τον έλεγχο αποκλίσεων λογαριασμών και την πρόσβαση Lifetime PRO.",
            "faq.q1.title": "Τι είναι το EMD και πώς λειτουργεί;",
            "faq.q1.answer": "Το EMD (Electricity Metrics Dashboard) είναι μια έξυπνη web εφαρμογή παρακολούθησης ενέργειας με καθαρό περιβάλλον Material. Καταχωρείτε απλώς τις μηνιαίες ενδείξεις του μετρητή σας και το σύστημα υπολογίζει αυτόματα τις διαφορές kWh, παρακολουθεί τις μηνιαίες και ετήσιες τάσεις και σας βοηθά να έχετε τον πλήρη έλεγχο της κατανάλωσής σας.",
            "faq.q2.title": "Υποστηρίζει διζωνικούς μετρητές Ημέρας & Νύχτας;",
            "faq.q2.answer": "Ναι. Τόσο το Δωρεάν Demo όσο και η έκδοση PRO προσφέρουν πλήρη υποστήριξη για διζωνικά τιμολόγια (Ημέρας & Νύχτας), διαχωρίζοντας και υπολογίζοντας αυτόματα την κατανάλωση kWh για κάθε ζώνη μεταξύ διαδοχικών ενδείξεων.",
            "faq.q3.title": "Πώς λειτουργεί ο εντοπισμός αποκλίσεων λογαριασμού και υπερχρεώσεων;",
            "faq.q3.answer": "Στην έκδοση PRO, το EMD συγκρίνει την πραγματική καταγεγραμμένη κατανάλωση kWh με τα αναμενόμενα μοτίβα χρήσης και τα χρεωμένα ποσά. Έτσι εντοπίζετε αμέσως ασυνήθιστες αυξήσεις, σφάλματα έναντι λογαριασμών ή πιθανές υπερχρεώσεις από τον πάροχό σας.",
            "faq.q4.title": "Τι είναι η εκτίμηση κατανάλωσης με Τεχνητή Νοημοσύνη (AI);",
            "faq.q4.answer": "Διαθέσιμη στο πακέτο PRO, η μηχανή πρόβλεψης AI αναλύει το μηνιαίο και εποχικό ιστορικό των kWh σας για να εκτιμήσει την επερχόμενη κατανάλωση ρεύματος, βοηθώντας σας να προγραμματίσετε έγκαιρα και να αποφύγετε απρόοπτους λογαριασμούς.",
            "faq.q5.title": "Μπορώ να εξάγω τις ενδείξεις και τα γραφήματά μου σε PDF ή CSV;",
            "faq.q5.answer": "Ναι. Με ένα κλικ μέσα από το PRO dashboard, μπορείτε να εξάγετε το πλήρες ιστορικό μετρήσεων και τις αναλυτικές συνόψεις σας σε καθαρές, εκτυπώσιμες αναφορές PDF ή αρχεία CSV για λογιστική χρήση, φορολογικό αρχείο ή προσωπική αρχειοθέτηση.",
            "faq.q6.title": "Ποια είναι η διαφορά μεταξύ του Δωρεάν Demo και της έκδοσης PRO;",
            "faq.q6.answer": "Το Δωρεάν Demo (€0) σας επιτρέπει να δοκιμάσετε την καταγραφή Ημέρας & Νύχτας, τον αυτόματο μηνιαίο υπολογισμό kWh, βασικά γραφήματα, 1 μετρητή ροής και ιστορικό έως 24 μηνών. Η έκδοση PRO ξεκλειδώνει απεριόριστες καταχωρήσεις & ιστορικό, εντοπισμό αποκλίσεων χρέωσης, διαδραστικά συγκριτικά γραφήματα (Μηνιαία & Ετήσια), προβλέψεις AI, εξαγωγή PDF & CSV με 1 κλικ και όλες τις μελλοντικές ενημερώσεις με προτεραιότητα στην υποστήριξη.",
            "faq.q7.title": "Το πακέτο PRO είναι συνδρομή ή εφάπαξ πληρωμή;",
            "faq.q7.answer": "Πρόκειται για μία εφάπαξ πληρωμή ύψους €10 για μόνιμη πρόσβαση (lifetime). Δεν υπάρχουν μηνιαίες ή ετήσιες επαναλαμβανόμενες χρεώσεις και όλες οι μελλοντικές ενημερώσεις του EMD περιλαμβάνονται χωρίς επιπλέον κόστος.",
            "faq.q8.title": "Πώς γίνονται οι πληρωμές και πόσο ασφαλή είναι τα δεδομένα μου;",
            "faq.q8.answer": "Όλες οι συναλλαγές διεκπεραιώνονται με ασφάλεια μέσω Stripe — δεν αποθηκεύουμε ποτέ τα στοιχεία της κάρτας σας. Ο λογαριασμός και τα δεδομένα των μετρητών σας προστατεύονται σύμφωνα με την αυστηρή Πολιτική Απορρήτου και την Πολιτική Αναφοράς Ευπαθειών μας.",
            "faq.cta.title": "Έτοιμοι να πάρετε τον έλεγχο της κατανάλωσης ρεύματος;",
            "faq.cta.description": "Δοκιμάστε δωρεάν το live demo ή ξεκλειδώστε σήμερα τη μόνιμη πρόσβαση PRO."
        },

        de: {
            "hero.badge": "Intelligente Energieüberwachung für zwei Zonen",
            "hero.title": "Verfolgen und analysieren Sie Ihren Stromverbrauch",
            "hero.description": "Erfassen Sie monatliche Tag- und Nachtzählerstände, erkennen Sie Abrechnungsabweichungen und visualisieren Sie Ihren monatlichen und jährlichen kWh-Verbrauch in einem übersichtlichen Dashboard.",
            "hero.dashboard": "Zum Dashboard",
            "hero.demo": "Live-Demo testen",
            "hero.signin": "Zum Dashboard anmelden",
			
		    "providers.badge": "Stromanbieter",
            "providers.title": "Finden Sie den richtigen Anbieter",
            "providers.description": "Wählen Sie einen Anbieter aus der Liste aus und geben Sie Ihre Daten ein, um Ihr Interesse zu bekunden.",
            "providers.cta": "Finden Sie den richtigen Anbieter",
			
		    "provider.meta.title": "Stromanbieter | EMD - Electricity Metrics Dashboard",
            "providers.badge": "Stromanbieter",
            "providers.title": "Finden Sie den richtigen Anbieter",
            "providers.description": "Wählen Sie einen Anbieter aus der Liste aus und geben Sie Ihre Daten ein, um Ihr Interesse zu bekunden.",
            "providers.cta": "Finden Sie den richtigen Anbieter",

            "provider.list.dei": "PPC (ΔΕΗ)",
            "provider.list.heron": "Heron",
            "provider.list.protergia": "Protergia",
            "provider.list.elpedison": "Elpedison",
            "provider.list.volton": "Volton",
            "provider.list.other": "Anderer Anbieter",

            "provider.err.provider": "Bitte wählen Sie einen Anbieter aus der Liste aus.",
            "provider.err.name": "Der vollständige Name ist erforderlich.",
            "provider.err.email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
            "provider.err.phone": "Die Telefonnummer ist ungültig.",

            "provider.alert.successTitle": "Vielen Dank!",
            "provider.alert.successText": "Ihre Interessenbekundung wurde erfolgreich gesendet. Wir werden uns in Kürze bei Ihnen melden.",
            "provider.alert.fixErrors": "Bitte korrigieren Sie Folgendes:",
            "provider.alert.errorTitle": "Etwas ist schiefgelaufen.",
            "provider.alert.errorText": "Bitte versuchen Sie es später erneut.",

            "provider.selector.title": "Anbieter auswählen",
            "provider.selector.label": "Stromanbieter",
            "provider.selector.placeholder": "-- Anbieter auswählen --",
            "provider.selector.hint": "Das Formular erscheint, sobald Sie einen Anbieter auswählen.",

            "provider.form.title": "Interessenbekundung für",
            "provider.form.name": "Vollständiger Name",
            "provider.form.email": "E-Mail",
            "provider.form.phone": "Telefon",
            "provider.form.area": "Region / Gemeinde",
            "provider.form.consumption": "Durchschnittlicher Monatsverbrauch (kWh)",
            "provider.form.message": "Nachricht (optional)",
            "provider.form.submit": "Senden",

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
            "links.contact": "Kontakt",

            "feature.day.title": "Tag- & Nachtzählung",
            "feature.day.text": "Volle Unterstützung für Zweizonenzähler mit automatischer Berechnung der kWh-Differenzen zwischen den Ablesungen.",
            "feature.analytics.title": "Interaktive Analysen",
            "feature.analytics.text": "Vergleichen Sie den monatlichen und jährlichen Stromverbrauch mit responsiven Material-3-Diagrammen und Durchschnittswerten.",
            "feature.pdf.title": "Sofortige PDF-Berichte",
            "feature.pdf.text": "Exportieren Sie Ihren vollständigen Ableseverlauf mit einem Klick in saubere, druckbare PDF-Berichte.",

            "pricing.title": "Wählen Sie Ihr Paket für EMD v2.1",
            "pricing.description": "Testen Sie die Live-Demo mit Beispieldaten oder schalten Sie den vollständigen lebenslangen Zugriff für Ihre realen Zähler mit einer einmaligen Zahlung frei.",

            "demo.title": "Demo",
            "demo.description": "Testen Sie EMD v2.1 und überwachen Sie den Stromverbrauch Ihres Hauses ganz einfach, bevor Sie kaufen.",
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
            "links.contact": "Kontakt",

            "faq.badge": "Hilfecenter & Dokumentation",
            "faq.title": "Häufig gestellte Fragen (FAQ)",
            "faq.description": "Alles, was Sie über EMD, Zweizonen-Tag- & Nachtmessung, KI-Verbrauchsprognosen, Abrechnungsprüfungen und den lebenslangen PRO-Zugang wissen müssen.",
            "faq.q1.title": "Was ist EMD und wie funktioniert es?",
            "faq.q1.answer": "EMD (Electricity Metrics Dashboard) ist eine intelligente Webanwendung zur Energieüberwachung mit einer übersichtlichen Material-3-Oberfläche. Sie geben einfach Ihre monatlichen Zählerstände ein, und das System berechnet automatisch die kWh-Verbrauchsdifferenzen, verfolgt monatliche sowie jährliche Trends und hilft Ihnen, die volle Kontrolle über Ihren Stromverbrauch zu behalten.",
            "faq.q2.title": "Werden Zweizonen-Stromzähler (Tag & Nacht) unterstützt?",
            "faq.q2.answer": "Ja. Sowohl die kostenlose Demo als auch die PRO-Version bieten volle Unterstützung für Zweizonentarife (Tag & Nacht) und trennen sowie berechnen den kWh-Verbrauch für jede Zone zwischen aufeinanderfolgenden Ablesungen automatisch.",
            "faq.q3.title": "Wie funktioniert die Erkennung von Abrechnungsabweichungen und Übergebühren?",
            "faq.q3.answer": "In der PRO-Version vergleicht EMD Ihren tatsächlich erfassten kWh-Verbrauch mit erwarteten Verbrauchsmustern und abgerechneten Werten. So lassen sich ungewöhnliche Spitzen, Schätzfehler oder mögliche Übergebühren Ihres Stromanbieters sofort erkennen.",
            "faq.q4.title": "Was ist die KI-gestützte Verbrauchsprognose?",
            "faq.q4.answer": "Die im PRO-Tarif verfügbare KI-Prognose-Engine analysiert Ihre historischen monatlichen und saisonalen kWh-Daten, um Ihren künftigen Stromverbrauch hochzurechnen – damit Sie vorausschauend planen und unerwartete Stromrechnungen vermeiden können.",
            "faq.q5.title": "Kann ich meine Zählerstände und Analysen als PDF oder CSV exportieren?",
            "faq.q5.answer": "Ja. Mit einem Klick im PRO-Dashboard können Sie Ihren gesamten Ableseverlauf sowie analytische Zusammenfassungen als saubere, druckbare PDF-Berichte oder CSV-Dateien für Buchhaltung, Steuerunterlagen oder die persönliche Archivierung exportieren.",
            "faq.q6.title": "Was ist der Unterschied zwischen der kostenlosen Demo und der PRO-Version?",
            "faq.q6.answer": "Mit der kostenlosen Demo (€0) können Sie die Tag- & Nachtzählung, die automatische monatliche kWh-Berechnung, Basisdiagramme, 1 Durchflusszähler und bis zu 24 Monate Historie testen. Die PRO-Version bietet unbegrenzte kWh-Einträge & Historie, Erkennung von Abrechnungsabweichungen, interaktive monatliche & jährliche Vergleichsdiagramme, KI-Verbrauchsprognosen, 1-Klick-PDF- & CSV-Exporte sowie alle künftigen Updates inklusive prioritärem Support.",
            "faq.q7.title": "Ist der PRO-Tarif ein Abonnement oder eine Einmalzahlung?",
            "faq.q7.answer": "Es handelt sich um eine einmalige Zahlung von €10 für lebenslangen Zugriff. Es gibt keine monatlichen oder jährlichen laufenden Gebühren, und alle künftigen Updates für EMD sind ohne Aufpreis enthalten.",
            "faq.q8.title": "Wie werden Zahlungen abgewickelt und sind meine Daten sicher?",
            "faq.q8.answer": "Alle Zahlungsvorgänge werden sicher über Stripe abgewickelt – wir speichern niemals Ihre Kreditkartendaten. Ihr Konto und Ihre Zählerdaten sind gemäß unseren strengen Datenschutz- und Sicherheitsrichtlinien geschützt.",
            "faq.cta.title": "Bereit, die volle Kontrolle über Ihren Stromverbrauch zu übernehmen?",
            "faq.cta.description": "Testen Sie die Live-Demo kostenlos oder sichern Sie sich noch heute lebenslangen PRO-Zugang."
        },
		
	    he: {
            "hero.badge": "ניטור אנרגיה חכם דו-תעריפי",
            "hero.title": "עקוב ונתח את צריכת החשמל שלך",
            "hero.description": "רשום את קריאות המונה החודשיות שלך ביום ובלילה, זהה חריגות בחיובים והצג את צריכת ה-kWh החודשית והשנתית שלך בלוח בקרה נקי בעיצוב Material.",
            "hero.dashboard": "מעבר ללוח הבקרה",
            "hero.demo": "נסה הדגמה חיה",
            "hero.signin": "התחבר ללוח הבקרה",
			
			"providers.badge": "ספקי חשמל",
            "providers.title": "מצאו את הספק המתאים",
            "providers.description": "בחרו ספק מהרשימה ומלאו את פרטיכם כדי להביע עניין.",
            "providers.cta": "מצאו את הספק המתאים",
			
		    "provider.meta.title": "ספקי חשמל | EMD - Electricity Metrics Dashboard",
            "providers.badge": "ספקי חשמל",
            "providers.title": "מצאו את הספק המתאים",
            "providers.description": "בחרו ספק מהרשימה ומלאו את פרטיכם כדי להביע עניין.",
            "providers.cta": "מצאו את הספק המתאים",

            "provider.list.dei": "PPC (ΔΕΗ)",
            "provider.list.heron": "Heron",
            "provider.list.protergia": "Protergia",
            "provider.list.elpedison": "Elpedison",
            "provider.list.volton": "Volton",
            "provider.list.other": "ספק אחר",

            "provider.err.provider": "אנא בחרו ספק מהרשימה.",
            "provider.err.name": "שם מלא הוא שדה חובה.",
            "provider.err.email": "אנא הזינו כתובת אימייל תקינה.",
            "provider.err.phone": "מספר הטלפון אינו תקין.",

            "provider.alert.successTitle": "תודה רבה!",
            "provider.alert.successText": "פנייתך נשלחה בהצלחה. ניצור איתך קשר בהקדם.",
            "provider.alert.fixErrors": "אנא תקנו את השגיאות הבאות:",
            "provider.alert.errorTitle": "משהו השתבש.",
            "provider.alert.errorText": "אנא נסו שוב מאוחר יותר.",

            "provider.selector.title": "בחירת ספק",
            "provider.selector.label": "ספק חשמל",
            "provider.selector.placeholder": "-- בחרו ספק --",
            "provider.selector.hint": "הטופס יופיע מיד לאחר בחירת ספק.",

            "provider.form.title": "הבעת עניין עבור",
            "provider.form.name": "שם מלא",
            "provider.form.email": "אימייל",
            "provider.form.phone": "טלפון",
            "provider.form.area": "אזור / עיר",
            "provider.form.consumption": "צריכה חודשית ממוצעת (kWh)",
            "provider.form.message": "הודעה (אופציונלי)",
            "provider.form.submit": "שליחה",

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
            "links.contact": "צור קשר",

            "feature.day.title": "מדידת יום ולילה",
            "feature.day.text": "תמיכה מלאה במונים דו-אזוריים עם חישוב אוטומטי של הפרשי kWh בין הקריאות.",
            "feature.analytics.title": "ניתוח נתונים אינטראקטיבי",
            "feature.analytics.text": "השווה את צריכת החשמל החודשית והשנתית באמצעות גרפים רספונסיביים וממוצעים.",
            "feature.pdf.title": "דוחות PDF מיידיים",
            "feature.pdf.text": "ייצא את היסטוריית קריאות המונה המלאה שלך לדוחות PDF נקיים ומוכנים להדפסה בלחיצה אחת.",

            "pricing.title": "בחר את החבילה שלך עבור EMD v2.1",
            "pricing.description": "התנסה בהדגמה החיה עם נתונים לדוגמה או פתח גישה מלאה לכל החיים עבור המונים האמיתיים שלך בתשלום חד-פעמי.",

            "demo.title": "הדגמה (Demo)",
            "demo.description": "נסה את EMD v2.1 ועקוב בקלות אחר צריכת החשמל הביתית שלך לפני הרכישה.",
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
            "links.contact": "צור קשר",

            "faq.badge": "מרכז עזרה ותיעוד",
            "faq.title": "שאלות נפוצות (FAQ)",
            "faq.description": "כל מה שצריך לדעת על EMD, מדידת יום ולילה דו-אזורית, תחזיות צריכה מבוססות AI, בדיקת חריגות בחיובים וגישת PRO לכל החיים.",
            "faq.q1.title": "מהו EMD וכיצד הוא פועל?",
            "faq.q1.answer": "EMD (Electricity Metrics Dashboard) היא אפליקציית רשת חכמה לניטור אנרגיה המעוצבת בממשק Material נקי. כל שעליך לעשות הוא להזין את קריאות המונה החודשיות שלך, והמערכת מחשבת אוטומטית את הפרשי צריכת ה-kWh, עוקבת אחר מגמות חודשיות ושנתיות ועוזרת לך לשמור על שליטה מלאה בצריכת החשמל.",
            "faq.q2.title": "האם המערכת תומכת במוני חשמל דו-אזוריים (יום ולילה)?",
            "faq.q2.answer": "כן. הן גרסת ההדגמה החינמית והן גרסת ה-PRO מציעות תמיכה מלאה בתעריפים דו-אזוריים (יום ולילה), ומפרידות ומחשבות אוטומטית את צריכת ה-kWh עבור כל אזור בין קריאות עוקבות.",
            "faq.q3.title": "כיצד פועל זיהוי חריגות בחיובים וחיובי יתר?",
            "faq.q3.answer": "בגרסת ה-PRO, מערכת EMD משווה את צריכת ה-kWh בפועל שנרשמה מול דפוסי הצריכה הצפויים והסכומים שחויבו. כך קל לזהות מיד קפיצות חריגות, טעויות בהערכות חשבון או חיובי יתר אפשריים מצד ספק החשמל.",
            "faq.q4.title": "מהי תחזית הצריכה המשוערת מבוססת AI?",
            "faq.q4.answer": "מנוע החיזוי מבוסס הבינה המלאכותית, הזמין בתוכנית ה-PRO, מנתח את נתוני ה-kWh ההיסטוריים החודשיים והעונתיים שלך כדי להעריך את צריכת החשמל הקרובה, ועוזר לך לתכנן מראש ולהימנע מחשבונות חשמל מפתיעים.",
            "faq.q5.title": "האם ניתן לייצא את הקריאות והניתוחים שלי ל-PDF או CSV?",
            "faq.q5.answer": "כן. בלחיצה אחת מתוך לוח הבקרה של PRO, תוכל לייצא את היסטוריית קריאות המונה המלאה ואת הסיכומים האנליטיים לדוחות PDF נקיים להדפסה או לקובצי CSV לצורכי הנהלת חשבונות, דיווחי מס או ארכיון אישי.",
            "faq.q6.title": "מה ההבדל בין גרסת ההדגמה החינמית לגרסת ה-PRO?",
            "faq.q6.answer": "גרסת ההדגמה החינמית (€0) מאפשרת להתנסות במדידת יום ולילה, חישוב kWh חודשי אוטומטי, גרפים בסיסיים, מונה זרימה אחד והיסטוריה של עד 24 חודשים. גרסת ה-PRO פותחת הזנות kWh והיסטוריה ללא הגבלה, זיהוי חריגות בחיוב, גרפי השוואה חודשיים ושנתיים אינטראקטיביים, תחזיות צריכה מבוססות AI, ייצוא PDF ו-CSV בלחיצה אחת ואת כל העדכונים העתידיים עם תמיכה בעדיפות עליונה.",
            "faq.q7.title": "האם תוכנית ה-PRO היא מנוי או תשלום חד-פעמי?",
            "faq.q7.answer": "זהו תשלום חד-פעמי בסך €10 עבור גישה לכל החיים. אין דמי מנוי חודשיים או שנתיים, וכל העדכונים העתידיים של EMD כלולים ללא עלות נוספת.",
            "faq.q8.title": "כיצד מעובדים התשלומים והאם הנתונים שלי מאובטחים?",
            "faq.q8.answer": "כל עסקאות התשלום מעובדות בצורה מאובטחת דרך Stripe — איננו שומרים לעולם את פרטי כרטיס האשראי שלך. החשבון ונתוני המונים שלך מוגנים בהתאם למדיניות הפרטיות ומדיניות דיווח הפגיעויות המחמירות שלנו.",
            "faq.cta.title": "מוכנים לקחת שליטה על צריכת החשמל שלכם?",
            "faq.cta.description": "נסו את ההדגמה החיה בחינם או פתחו גישת PRO לכל החיים עוד היום."
        }

    };

    const languageSelect = document.getElementById('languageSelect');

    // 1. Έλεγχος αν υπάρχει ?lang= στο URL
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');

    // 2. Προτεραιότητα: URL -> localStorage -> προεπιλογή ('en')
    let currentLang = (urlLang && translations[urlLang])
        ? urlLang
        : (localStorage.getItem('emd-lang') || 'en');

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

        // Ορισμός γλώσσας και κατεύθυνσης (RTL για Εβραϊκά)
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'he') ? 'rtl' : 'ltr';

        if (languageSelect) {
            languageSelect.value = lang;
        }
        
        localStorage.setItem('emd-lang', lang);
    }

    if (languageSelect) {
        languageSelect.addEventListener('change', function () {
            const selectedLang = this.value;
            applyLanguage(selectedLang);

            // Ενημέρωση και του URL χωρίς reload της σελίδας
            const url = new URL(window.location);
            url.searchParams.set('lang', selectedLang);
            window.history.replaceState({}, '', url);
        });
    }

    applyLanguage(currentLang);
});

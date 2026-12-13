# Electricity Metrics Dashboard
# V. 2.1

markdown
# EMD - Σύστημα Διαχείρισης Δεδομένων

Web εφαρμογή σε Python (Flask) με σύνδεση σε βάση δεδομένων MySQL.

## Εκτέλεση στο GitHub Codespaces

1. Ανοίξτε το repository στο GitHub -> **Code** -> **Codespaces** -> **Create codespace on main**.
2. Μόλις ανοίξει το terminal, ξεκινήστε την υπηρεσία της MySQL και δημιουργήστε τη βάση δεδομένων `emd_db`:
   ```bash
   mysql.server start
   mysql -u root -e "CREATE DATABASE IF NOT EXISTS emd_db;"
   ```
3. Εκκινήστε την εφαρμογή:
   ```bash
   python app.py
   ```
4. Ανοίξτε τη διεύθυνση του **Port 5000** από το αναδυόμενο παράθυρο.

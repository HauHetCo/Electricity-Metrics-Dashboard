# EMD | Electricity Metrics Dashboard | SaaS  Web App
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


# Claude Sonnet 5.5

## Privacy safeguards
We have implemented several safeguards to protect your data, including limited retention periods for sensitive information, restricted access to user session data, and clear policies against using feedback for model training.

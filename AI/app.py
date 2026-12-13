import os
from flask import Flask, render_template, request, redirect, url_for
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# Ρύθμιση σύνδεσης με MySQL (προεπιλογή για το Codespaces)
DB_USER = os.getenv("DB_USER", "root")
DB_PASS = os.getenv("DB_PASS", "")
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_NAME = os.getenv("DB_NAME", "emd_db")

app.config["SQLALCHEMY_DATABASE_URI"] = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


# Μοντέλο πίνακα στη βάση δεδομένων
class Record(db.Model):
    __tablename__ = "records"
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(255), nullable=True)


@app.route("/")
def index():
    records = Record.query.all()
    return render_template("index.html", records=records)


@app.route("/add", methods=["POST"])
def add_record():
    title = request.form.get("title")
    description = request.form.get("description")
    if title:
        new_record = Record(title=title, description=description)
        db.session.add(new_record)
        db.session.commit()
    return redirect(url_for("index"))


@app.route("/delete/<int:record_id>", methods=["POST"])
def delete_record(record_id):
    record = Record.query.get_or_404(record_id)
    db.session.delete(record)
    db.session.commit()
    return redirect(url_for("index"))


if __name__ == "__main__":
    with app.app_context():
        db.create_all()  # Δημιουργεί αυτόματα τους πίνακες στη MySQL
    app.run(host="0.0.0.0", port=5000, debug=True)

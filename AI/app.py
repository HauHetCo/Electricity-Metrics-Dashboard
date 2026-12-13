import os
from datetime import datetime
from flask import Flask, render_template, request, redirect, url_for
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# Σύνδεση με MySQL
DB_USER = os.getenv("DB_USER", "root")
DB_PASS = os.getenv("DB_PASS", "")
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_NAME = os.getenv("DB_NAME", "emd_db")

app.config["SQLALCHEMY_DATABASE_URI"] = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

MONTH_NAMES = [
    "Ιαν", "Φεβ", "Μαρ", "Απρ", "Μαϊ", "Ιουν",
    "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"
]


# Μοντέλο MySQL για τις καταχωρήσεις κατανάλωσης
class ConsumptionRecord(db.Model):
    __tablename__ = "consumption_records"
    id = db.Column(db.Integer, primary_key=True)
    year = db.Column(db.Integer, nullable=False)
    month = db.Column(db.Integer, nullable=False)  # 1 έως 12
    consumption = db.Column(db.Float, nullable=False)

    __table_args__ = (db.UniqueConstraint("year", "month", name="uq_year_month"),)


def calculate_consumption_overview(records):
    """Μεταφορά της λογικής πρόβλεψης κατανάλωσης από PHP σε Python."""
    if not records:
        return {}

    by_year_month = {}
    all_values = []
    month_buckets = {m: [] for m in range(1, 13)}

    for r in records:
        by_year_month.setdefault(r.year, {})[r.month] = r.consumption
        all_values.append(r.consumption)
        month_buckets[r.month].append(r.consumption)

    # Γενικός μέσος όρος & εποχικός μέσος όρος ανά μήνα
    average_consumption = sum(all_values) / len(all_values) if all_values else 0.0
    seasonal_avg = {
        m: (sum(vals) / len(vals) if vals else None)
        for m, vals in month_buckets.items()
    }

    current_year = datetime.now().year
    forecast_years = sorted(set(by_year_month.keys()) | {current_year, current_year + 1})
    forecast_data_by_year = {}

    for yr in forecast_years:
        year_recorded = by_year_month.get(yr, {})
        recorded_count = len(year_recorded)
        recorded_sum = sum(year_recorded.values())

        year_monthly_pace = (recorded_sum / recorded_count) if recorded_count > 0 else average_consumption

        ratio_numerator = 0.0
        ratio_denominator = 0.0
        for m, v in year_recorded.items():
            if seasonal_avg[m] is not None and seasonal_avg[m] > 0:
                ratio_numerator += v
                ratio_denominator += seasonal_avg[m]

        year_trend_factor = (ratio_numerator / ratio_denominator) if ratio_denominator > 0 else 1.0

        months_list = []
        actual_total = 0.0
        remaining_forecast = 0.0

        for m in range(1, 13):
            if m in year_recorded:
                actual_val = round(year_recorded[m], 2)
                actual_total += actual_val
                months_list.append({
                    "month": MONTH_NAMES[m - 1],
                    "actual": actual_val,
                    "forecast": None,
                    "combined": actual_val,
                    "isForecast": False
                })
            else:
                if seasonal_avg[m] is not None and recorded_count > 0:
                    est_val = round(seasonal_avg[m] * year_trend_factor, 2)
                elif seasonal_avg[m] is not None:
                    est_val = round(seasonal_avg[m], 2)
                else:
                    est_val = round(year_monthly_pace, 2)

                remaining_forecast += est_val
                months_list.append({
                    "month": MONTH_NAMES[m - 1],
                    "actual": None,
                    "forecast": est_val,
                    "combined": est_val,
                    "isForecast": True
                })

        forecast_data_by_year[str(yr)] = {
            "year": str(yr),
            "months": months_list,
            "actualTotal": round(actual_total, 2),
            "remainingForecast": round(remaining_forecast, 2),
            "projectedYearTotal": round(actual_total + remaining_forecast, 2),
            "recordedMonthsCount": recorded_count
        }

    return forecast_data_by_year


@app.route("/")
def index():
    records = ConsumptionRecord.query.order_by(ConsumptionRecord.year.desc(), ConsumptionRecord.month.asc()).all()
    overview_data = calculate_consumption_overview(records)
    selected_year = request.args.get("year")

    if not selected_year and overview_data:
        current_yr_str = str(datetime.now().year)
        selected_year = current_yr_str if current_yr_str in overview_data else list(overview_data.keys())[-1]

    active_overview = overview_data.get(selected_year) if selected_year else None

    return render_template(
        "index.html",
        records=records,
        overview_data=overview_data,
        active_overview=active_overview,
        selected_year=selected_year,
        month_names=MONTH_NAMES
    )


@app.route("/add", methods=["POST"])
def add_consumption():
    year = int(request.form.get("year"))
    month = int(request.form.get("month"))
    consumption = float(request.form.get("consumption"))

    # Αν υπάρχει ήδη καταχώρηση για το ίδιο έτος/μήνα, την ενημερώνει
    existing = ConsumptionRecord.query.filter_by(year=year, month=month).first()
    if existing:
        existing.consumption = consumption
    else:
        db.session.add(ConsumptionRecord(year=year, month=month, consumption=consumption))

    db.session.commit()
    return redirect(url_for("index", year=year))


@app.route("/delete/<int:record_id>", methods=["POST"])
def delete_consumption(record_id):
    record = ConsumptionRecord.query.get_or_404(record_id)
    yr = record.year
    db.session.delete(record)
    db.session.commit()
    return redirect(url_for("index", year=yr))


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(host="0.0.0.0", port=5000, debug=True)

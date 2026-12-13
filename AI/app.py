from flask import Flask

app = Flask(__name__)


@app.route("/")
def home():
    return """
    <html>
        <head><title>EMD Web App</title></head>
        <body style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <h1>Καλώς ήρθατε στο EMD!</h1>
            <p>Η web εφαρμογή τρέχει επιτυχώς.</p>
        </body>
    </html>
    """


if __name__ == "__main__":
    # Το host="0.0.0.0" επιτρέπει την προβολή στο GitHub Codespaces
    app.run(host="0.0.0.0", port=5000, debug=True)

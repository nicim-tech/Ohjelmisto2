import json
from pathlib import Path

from flask import Flask, jsonify

app = Flask(__name__)
# Näytetään ä ja ö sellaisenaan JSON-vastauksessa
app.json.ensure_ascii = False

DICTIONARY_FILE = Path(__file__).parent / "dictionary.json"


def load_dictionary():
    """Lukee sanakirjan levyltä ja muuttaa avaimet pieniksi kirjaimiksi."""
    with open(DICTIONARY_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)
    return {key.lower(): value for key, value in data.items()}


dictionary = load_dictionary()


@app.route("/translate/<word>", methods=["GET"])
def translate(word):
    # Haku ei erottele isoja ja pieniä kirjaimia
    key = word.strip().lower()
    finnish = dictionary.get(key)

    if finnish is None:
        return jsonify({"error": "Word not found"}), 404

    return jsonify({"English": key, "Finnish": finnish})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000, debug=True)
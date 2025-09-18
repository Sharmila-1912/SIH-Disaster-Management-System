import os
import joblib
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY")

# Load trained model
model = joblib.load("model.pkl")

app = Flask(__name__)
CORS(app)  # allow frontend requests

def fetch_weather(city):
    """Fetch weather from OpenWeather API"""
    url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={OPENWEATHER_API_KEY}&units=metric"
    response = requests.get(url)
    response.raise_for_status()
    return response.json()

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    city = data.get("city")
    if not city:
        return jsonify({"error": "City is required"}), 400

    try:
        weather = fetch_weather(city)
    except Exception as e:
        return jsonify({"error": "Failed to fetch weather", "details": str(e)}), 500

    # Extract features
    rainfall_1h = 0.0
    if "rain" in weather and "1h" in weather["rain"]:
        rainfall_1h = float(weather["rain"]["1h"])
    humidity = float(weather["main"]["humidity"])
    temp = float(weather["main"]["temp"])
    river_level = 5.0  # demo, replace with real sensor/river API

    features = [[rainfall_1h, river_level, humidity, temp]]

    prob = model.predict_proba(features)[0][1]  # probability of flood
    pred = int(model.predict(features)[0])

    response = {
        "city": city,
        "prediction": pred,
        "flood_risk": "High" if pred == 1 else "Low",
        "confidence": float(prob),
        "features": {
            "rainfall_1h": rainfall_1h,
            "river_level": river_level,
            "humidity": humidity,
            "temp": temp,
        },
    }

    return jsonify(response)

@app.route("/")
def index():
    return "🌊 Flood Prediction Backend Running"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

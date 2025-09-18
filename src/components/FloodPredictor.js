import React, { useState } from "react";
import axios from "axios";

function FloodPredictor() {
  const [city, setCity] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", {
        city: city,
      });
      setPrediction(res.data);
    } catch (error) {
      console.error("Error fetching prediction:", error);
      alert("Failed to fetch prediction. Check if backend is running.");
    }
    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🌊 Flood Prediction System</h2>

      <div className="card p-4 shadow-lg border-0 rounded-3">
        <div className="mb-3">
          <label className="form-label">Enter City</label>
          <input
            type="text"
            className="form-control"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Chennai"
          />
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={handlePredict}
          disabled={loading}
        >
          {loading ? "Predicting..." : "Predict Flood Risk"}
        </button>

        {prediction && (
          <div className="alert alert-info mt-4">
            <h5>Result for {prediction.city}:</h5>
            <p>
              <strong>Flood Risk:</strong> {prediction.flood_risk}
            </p>
            <p>
              <strong>Confidence:</strong>{" "}
              {(prediction.confidence * 100).toFixed(2)}%
            </p>

            <h6>Weather Data:</h6>
            <ul>
              <li>🌧 Rainfall (1h): {prediction.features.rainfall_1h} mm</li>
              <li>🌡 Temperature: {prediction.features.temp} °C</li>
              <li>💧 Humidity: {prediction.features.humidity} %</li>
              <li>🌊 River Level: {prediction.features.river_level} m</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default FloodPredictor;

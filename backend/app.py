from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)

ALLOWED_ORIGIN = "https://renewable-energy-production-predict-delta.vercel.app"

CORS(
    app,
    resources={r"/*": {"origins": [ALLOWED_ORIGIN, "http://localhost:5173"]}},
    methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

@app.after_request
def add_cors_headers(response):
    origin = request.headers.get("Origin")
    if origin in [ALLOWED_ORIGIN, "http://localhost:5173"]:
        response.headers["Access-Control-Allow-Origin"] = origin
        response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
        response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response

model = joblib.load("model.pkl")
features = joblib.load("features.pkl")

@app.route("/")
def home():
    return jsonify({"message": "Renewable Energy Forecasting API is Running"})

@app.route("/predict", methods=["POST", "OPTIONS"])
def predict():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json()
    date = datetime.strptime(data["Date"], "%Y-%m-%d")

    row_dict = {
        "Year": date.year,
        "Month": date.month,
        "Day": date.day,
        "Start_Hour": int(data["Start_Hour"]),
        "End_Hour": int(data["End_Hour"]),
        "Day_of_Year": int(data.get("Day_of_Year", date.timetuple().tm_yday)),
        f"Source_{data['Source']}": 1,
        f"Day_Name_{data['Day_Name']}": 1,
        f"Month_Name_{data['Month_Name']}": 1,
        f"Season_{data['Season']}": 1,
    }

    input_array = np.array([[row_dict.get(col, 0) for col in features]])
    prediction = model.predict(input_array)

    return jsonify({"predicted_energy": float(prediction[0])})

if __name__ == "__main__":
    app.run(debug=True)

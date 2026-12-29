from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Use mmap_mode='r' so joblib reads the model from disk without duplicating it in RAM
model = joblib.load("model.pkl", mmap_mode="r")
features = joblib.load("features.pkl")

@app.route("/")
def home():
    return jsonify({"message": "Renewable Energy Forecasting API is Running"})

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    date = datetime.strptime(data["Date"], "%Y-%m-%d")

    # Build the 1-row feature vector directly with NumPy instead of pandas
    row_dict = {
        "Year": date.year,
        "Month": date.month,
        "Day": date.day,
        "Start_Hour": data["Start_Hour"],
        "End_Hour": data["End_Hour"],
        f"Source_{data['Source']}": 1,
        f"Day_Name_{data['Day_Name']}": 1,
        f"Month_Name_{data['Month_Name']}": 1,
        f"Season_{data['Season']}": 1,
    }

    input_array = np.array([[row_dict.get(col, 0) for col in features]])
    prediction = model.predict(input_array)

    return jsonify({"predicted_energy": float(prediction[0])})

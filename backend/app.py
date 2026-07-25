from flask import Flask, request, jsonify
from flask_cors import CORS

import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("model.pkl")

# Load scaler if you used one
# scaler = joblib.load("scaler.pkl")

@app.route("/")
def home():
    return jsonify({
        "message": "Renewable Energy Forecasting API is Running"
    })


@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    # Create DataFrame with the SAME column names
    # that were used during training
    
    from datetime import datetime
    date = datetime.strptime(data["Date"], "%Y-%m-%d")

    input_data = pd.DataFrame([{
    "Year": date.year,
    "Month": date.month,
    "Day": date.day,
    "Start_Hour": data["Start_Hour"],
    "End_Hour": data["End_Hour"],
    "Source": data["Source"],
    "Day_Name": data["Day_Name"],
    "Month_Name": data["Month_Name"],
    "Season": data["Season"]
    }])

    input_data = pd.get_dummies(input_data)

    features = joblib.load("features.pkl")

    input_data = input_data.reindex(columns=features, fill_value=0)

    # If scaler was used
    # input_data = scaler.transform(input_data)

    prediction = model.predict(input_data)

    return jsonify({
        "predicted_energy": float(prediction[0])
    })


if __name__ == "__main__":
    app.run(debug=True)
    
    
    
    
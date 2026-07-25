import joblib
import pandas as pd

model = joblib.load("model.pkl")
features = joblib.load("features.pkl")

sample = pd.DataFrame([{
    "Date":"2025-11-30",
    "Start_Hour":10,
    "End_Hour":11,
    "Source":"Wind",
    "Day_of_Year":334,
    "Day_Name":"Sunday",
    "Month_Name":"November",
    "Season":"Fall"
}])

sample["Date"] = pd.to_datetime(sample["Date"])

sample["Year"] = sample["Date"].dt.year
sample["Month"] = sample["Date"].dt.month
sample["Day"] = sample["Date"].dt.day

sample.drop("Date", axis=1, inplace=True)

sample = pd.get_dummies(sample)

for col in features:
    if col not in sample.columns:
        sample[col] = 0

sample = sample[features]

prediction = model.predict(sample)

print("Predicted Production:", prediction[0])
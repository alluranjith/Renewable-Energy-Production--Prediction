import pandas as pd
import joblib
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error

# ==============================
# Load Dataset
# ==============================
df = pd.read_csv("Energy Production Dataset.csv")

# ==============================
# Convert Date column
# ==============================
df["Date"] = pd.to_datetime(df["Date"])

df["Year"] = df["Date"].dt.year
df["Month"] = df["Date"].dt.month
df["Day"] = df["Date"].dt.day

# Remove original Date column
df.drop("Date", axis=1, inplace=True)

# ==============================
# Convert categorical columns
# ==============================
categorical_columns = [
    "Source",
    "Day_Name",
    "Month_Name",
    "Season"
]

df = pd.get_dummies(df, columns=categorical_columns)

# ==============================
# Features and Target
# ==============================
X = df.drop("Production", axis=1)
y = df["Production"]

# Save feature names
joblib.dump(list(X.columns), "features.pkl")

# ==============================
# Split Dataset
# ==============================
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# ==============================
# Train Model
# ==============================
model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)

model.fit(X_train, y_train)

# ==============================
# Test Model
# ==============================
pred = model.predict(X_test)

print("R2 Score :", r2_score(y_test, pred))
print("MAE      :", mean_absolute_error(y_test, pred))

# ==============================
# Save Model
# ==============================
joblib.dump(model, "model.pkl")

print("\n✅ model.pkl created successfully!")
print("✅ features.pkl created successfully!")
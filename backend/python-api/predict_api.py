from flask import Flask, request, jsonify
import pandas as pd
from sklearn.ensemble import RandomForestClassifier

app = Flask(__name__)

# Demo model for seasonal job demand
def train_demo_model():
    data = pd.DataFrame({
        "Season": ["Summer", "Winter", "Spring", "Autumn"]*5,
        "Region": ["North", "South", "East", "West"]*5,
        "JobType": ["Analyst", "Sales", "Developer", "Manager"]*5,
        "Demand": ["High","Medium","Low","Medium"]*5
    })
    X = pd.get_dummies(data[["Season","Region","JobType"]])
    y = data["Demand"]
    model = RandomForestClassifier()
    model.fit(X, y)
    return model

model = train_demo_model()

@app.route("/predict", methods=["POST"])
def predict():
    file = request.files.get("file")
    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    df = pd.read_csv(file)
    X_new = pd.get_dummies(df[["Season","Region","JobType"]])
    
    # Align columns with training
    for col in model.feature_names_in_:
        if col not in X_new:
            X_new[col] = 0
    X_new = X_new[model.feature_names_in_]

    preds = model.predict(X_new)
    df["prediction"] = preds
    return df.to_json(orient="records")

if __name__ == "__main__":
    app.run(port=6000)

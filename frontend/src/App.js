import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    jobType: "",
    season: "Summer",
    region: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(""); // clear previous result

    try {
      const response = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      // Set colored result based on prediction
      let predictionText = `Prediction: ${data.prediction} for ${data.jobType} in ${data.region}`;
      setResult(predictionText);
    } catch (error) {
      setResult("⚠️ Error connecting to backend");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Determine result color class
  const resultClass =
    result.includes("High")
      ? "result-high"
      : result.includes("Medium")
      ? "result-medium"
      : result.includes("Low")
      ? "result-low"
      : "";

  return (
    <div className="app-container">
      <header className="header">
        <h1>AI Job Demand Forecasting</h1>
        <p>Predict and manage workforce requirements efficiently</p>
      </header>

      <main className="main">
        {/* Form Section */}
        <section className="form-section">
          <h2>Enter Job Details</h2>
          <form className="forecast-form" onSubmit={handleSubmit}>
            <label>Job Type:</label>
            <input
              type="text"
              name="jobType"
              placeholder="e.g., Data Analyst"
              value={formData.jobType}
              onChange={handleChange}
              required
            />

            <label>Season:</label>
            <select
              name="season"
              value={formData.season}
              onChange={handleChange}
            >
              <option>Summer</option>
              <option>Winter</option>
              <option>Spring</option>
              <option>Autumn</option>
            </select>

            <label>Region:</label>
            <input
              type="text"
              name="region"
              placeholder="e.g., New York"
              value={formData.region}
              onChange={handleChange}
              required
            />

            <button type="submit">Predict Demand</button>
          </form>
        </section>

        {/* Result Section */}
        <section className="result-section">
          <h2>Forecast Result</h2>
          <div className={`result-box ${resultClass}`}>
            {loading ? <div className="loader"></div> : result || "Prediction will appear here..."}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 Job Demand AI | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;

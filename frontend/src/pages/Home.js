import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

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
    setResult("");

    try {
      const response = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      let predictionText = `Prediction: ${data.prediction} for ${data.jobType} in ${data.region}`;
      setResult(predictionText);
    } catch (error) {
      setResult("⚠️ Error connecting to backend");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const resultClass =
    result.includes("High")
      ? "result-high"
      : result.includes("Medium")
      ? "result-medium"
      : result.includes("Low")
      ? "result-low"
      : "";

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>AI Forecasting for Seasonal Job Demands</h1>
        <p>
          Upload your job data CSV or predict single job demand. Visualize
          insights in real-time and manage workforce efficiently.
        </p>
        <div className="hero-buttons">
          <button onClick={() => navigate("/upload")}>Upload CSV</button>
          <button onClick={() => navigate("/dashboard")}>View Dashboard</button>
        </div>
      </section>

      {/* Job Prediction Form */}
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
          <select name="season" value={formData.season} onChange={handleChange}>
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

      <footer className="footer">
        <p>© 2025 Job Demand AI | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default Home;

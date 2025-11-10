import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/last-predictions");
        const predictions = await res.json();

        // Prepare data for chart
        const seasons = ["Summer", "Winter", "Spring", "Autumn"];
        const chartData = seasons.map((season) => {
          const filtered = predictions.filter((p) => p.Season === season);
          return {
            season,
            High: filtered.filter((f) => f.prediction === "High").length,
            Medium: filtered.filter((f) => f.prediction === "Medium").length,
            Low: filtered.filter((f) => f.prediction === "Low").length,
          };
        });

        setData(chartData);
      } catch (err) {
        console.error("Error fetching predictions:", err);
      }
    };

    fetchPredictions();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Forecast Dashboard</h1>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="season" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="High" stackId="a" fill="#22c55e" />
          <Bar dataKey="Medium" stackId="a" fill="#facc15" />
          <Bar dataKey="Low" stackId="a" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Dashboard;

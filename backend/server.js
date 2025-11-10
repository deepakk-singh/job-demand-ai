import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import multer from "multer";
import csv from "csv-parser";
import fs from "fs";
import fetch from "node-fetch";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const upload = multer({ dest: "uploads/" });
let lastPredictions = [];

app.post("/api/upload", upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).send("No file uploaded.");

  try {
    const pythonRes = await fetch("http://localhost:6000/predict", {
      method: "POST",
      body: fs.createReadStream(req.file.path),
    });

    if (pythonRes.ok) {
      const results = await pythonRes.json();
      fs.unlinkSync(req.file.path);
      lastPredictions = results;
      return res.json(results);
    }
    console.error("Python API error, using demo logic.");
  } catch (err) {
    console.error("Python API not available, using demo logic.", err);
  }

  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => {
      const demand =
        data.Season === "Summer"
          ? "High"
          : data.Season === "Winter"
          ? "Medium"
          : "Low";
      results.push({ ...data, prediction: demand });
    })
    .on("end", () => {
      fs.unlinkSync(req.file.path);
      lastPredictions = results;
      res.json(results);
    });
});

app.get("/api/last-predictions", (req, res) => {
  res.json(lastPredictions);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

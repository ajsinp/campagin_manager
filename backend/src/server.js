import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// ✅ JSON file path
const DATA_FILE = path.resolve("campaign.json");

app.use(cors());
app.use(express.json());

// ✅ Ensure data file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ campaign: [] }, null, 2));
}

// ✅ GET all campaigns
app.get("/campaign", (req, res) => {
  try {
    const content = fs.readFileSync(DATA_FILE, "utf-8");
    const data = content ? JSON.parse(content) : { campaign: [] };
    res.json(data.campaign || []);
  } catch (err) {
    console.error("Error reading file:", err);
    res.status(500).json({ error: "Failed to read campaigns." });
  }
});

// ✅ POST new campaign
app.post("/campaign", (req, res) => {
  const { name, type, description } = req.body;
  if (!name || !type || !description) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const content = fs.readFileSync(DATA_FILE, "utf-8");
    const data = content ? JSON.parse(content) : { campaign: [] };

    const newCampaign = {
      id: Date.now(),
      name,
      type,
      description,
      status: "Active",
      createdAt: new Date().toISOString(),
    };

    data.campaign.push(newCampaign);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

    res.status(201).json(newCampaign);
  } catch (err) {
    console.error("Error saving campaign:", err);
    res.status(500).json({ error: "Error saving campaign." });
  }
});

// ✅ CLEAR all campaigns (used on reload)
app.get("/clear", (req, res) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ campaign: [] }, null, 2));
    res.json({ message: "All campaigns cleared." });
  } catch (err) {
    console.error("Error clearing campaigns:", err);
    res.status(500).json({ error: "Failed to clear campaigns." });
  }
});

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);

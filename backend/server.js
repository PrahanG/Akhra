// server.js
const express = require("express");
const fs = require("fs");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const twilio = require("twilio");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const DB_FILE = "db.json";

// ---------------- Twilio WhatsApp Setup ----------------
const TWILIO_SID = "ACafaffa9765b0c0b5d292b72dc6e6985e"; // replace with your Account SID
const TWILIO_AUTH = "baa671cb290818443217f5d382ffcb58";  // replace with your Auth Token
const WHATSAPP_FROM = "whatsapp:+14155238886"; // Twilio Sandbox number
const WHATSAPP_TO = "whatsapp:+918328631361"; // your WhatsApp number

const client = new twilio(TWILIO_SID, TWILIO_AUTH);

async function sendWhatsApp(user, lat, lng, type) {
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const message = `🚨 SOS Alert!\nUser: ${user}\nType: ${type}\nLocation: ${mapLink}`;

  try {
    const msg = await client.messages.create({
      from: WHATSAPP_FROM,
      to: WHATSAPP_TO,
      body: message
    });
    console.log("✅ WhatsApp sent successfully:", msg.sid);
  } catch (err) {
    console.error("❌ WhatsApp send failed!");
    console.error("Error Code:", err.code || "N/A");
    console.error("Message:", err.message);
    console.error("More Info:", err.moreInfo || "No extra info");
  }
}

// ---------------- JSON File Utilities ----------------
function loadAlerts() {
  if (!fs.existsSync(DB_FILE)) return [];
  const content = fs.readFileSync(DB_FILE, "utf-8").trim();
  if (!content) return [];
  try {
    return JSON.parse(content);
  } catch (err) {
    console.error("Error parsing db.json:", err);
    return [];
  }
}

function saveAlerts(alerts) {
  fs.writeFileSync(DB_FILE, JSON.stringify(alerts, null, 2));
}

// ---------------- Routes ----------------

// POST /sos → Save new alert
app.post("/sos", async (req, res) => {
  const { user, lat, lng, type = "General" } = req.body;

  if (!user || !lat || !lng) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const alerts = loadAlerts();
  const newAlert = {
    id: uuidv4(),
    user,
    lat,
    lng,
    type,
    status: "Active",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  alerts.push(newAlert);
  saveAlerts(alerts);

  // Try sending WhatsApp notification
  await sendWhatsApp(user, lat, lng, type);

  res.json({ message: "SOS recorded (check console for WhatsApp status)", alert: newAlert });
});

// GET /sos → Fetch all alerts
app.get("/sos", (req, res) => {
  const alerts = loadAlerts();
  res.json(alerts);
});

// GET /sos/:id → Fetch a specific alert
app.get("/sos/:id", (req, res) => {
  const alerts = loadAlerts();
  const alert = alerts.find((a) => a.id === req.params.id);
  if (!alert) return res.status(404).json({ error: "Alert not found" });
  res.json(alert);
});

// PUT /sos/:id → Update an alert (status, type, etc.)
app.put("/sos/:id", (req, res) => {
  const alerts = loadAlerts();
  const idx = alerts.findIndex((a) => a.id === req.params.id);

  if (idx === -1) return res.status(404).json({ error: "Alert not found" });

  alerts[idx] = { ...alerts[idx], ...req.body, updatedAt: new Date().toISOString() };
  saveAlerts(alerts);

  res.json({ message: "Alert updated", alert: alerts[idx] });
});

// DELETE /sos/:id → Remove an alert
app.delete("/sos/:id", (req, res) => {
  let alerts = loadAlerts();
  const before = alerts.length;
  alerts = alerts.filter((a) => a.id !== req.params.id);

  if (alerts.length === before) return res.status(404).json({ error: "Alert not found" });

  saveAlerts(alerts);
  res.json({ message: "Alert deleted" });
});

// ---------------- Start Server ----------------
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

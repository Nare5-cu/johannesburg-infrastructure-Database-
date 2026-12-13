//  Johannesburg Infrastructure — MongoDB Atlas Express Server
//  Run: node server.js
//  Then open: http://localhost:3000

require('dotenv').config();
const express    = require('express');
const { MongoClient } = require('mongodb');
const path       = require('path');

const app  = express();
const PORT = Number(process.env.PORT || 3000);
const HOST = '127.0.0.1';

const ATLAS_URI = process.env.ATLAS_URI;
const DB_NAME   = "Johannesburg_Infrastructure_DB";

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

let db;
async function connectDB() {
  try {
    if (!ATLAS_URI) throw new Error('ATLAS_URI is missing');
    const client = new MongoClient(ATLAS_URI, { serverSelectionTimeoutMS: 10000 });
    await client.connect();
    db = client.db(DB_NAME);
    await db.command({ ping: 1 });
    console.log("✅ Connected to MongoDB Atlas — Johannesburg_Infrastructure_DB");
  } catch (err) {
    console.error("❌ Database connection failed. Check ATLAS_URI in .env, cluster status and Atlas IP access.");
    throw err;
  }
}

//  API ROUTES

// GET all maintenance requests
app.get('/api/requests', async (req, res) => {
  try {
    const data = await db.collection('maintenance_requests').find({}).toArray();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Database operation failed' });
  }
});

// GET requests filtered by status
app.get('/api/requests/status/:status', async (req, res) => {
  try {
    const data = await db.collection('maintenance_requests')
      .find({ status: req.params.status }).toArray();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Database operation failed' });
  }
});

// GET all assets
app.get('/api/assets', async (req, res) => {
  try {
    const data = await db.collection('assets').find({}).toArray();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Database operation failed' });
  }
});

// GET all workers
app.get('/api/workers', async (req, res) => {
  try {
    const data = await db.collection('workers').find({}).toArray();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Database operation failed' });
  }
});

// GET stats (mirrors Maintenance_Report stored procedure)
app.get('/api/stats', async (req, res) => {
  try {
    const requests = await db.collection('maintenance_requests').find({}).toArray();
    const total     = requests.length;
    const completed = requests.filter(r => r.status === 'Completed').length;
    const pending   = requests.filter(r => r.status === 'Pending').length;
    const approved  = requests.filter(r => r.status === 'Approved').length;
    const declined  = requests.filter(r => r.status === 'Declined').length;
    res.json({ total, completed, pending, approved, declined });
  } catch (err) {
    res.status(500).json({ error: 'Database operation failed' });
  }
});

// UPDATE a request status (BEFORE/AFTER demo)
app.patch('/api/requests/:type', async (req, res) => {
  if (process.env.ENABLE_WRITE_DEMO !== 'true') {
    return res.status(403).json({ error: 'Write demo is disabled' });
  }
  const labels = { Pending: 'Still Open', Approved: 'In Progress', Completed: 'Closed', Declined: 'Rejected' };
  const status = req.body?.status;
  if (!Object.hasOwn(labels, status)) return res.status(400).json({ error: 'Invalid status' });
  try {
    const result = await db.collection('maintenance_requests')
      .updateOne(
        { request_type: req.params.type },
        { $set: { status, request_label: labels[status] } }
      );
    res.json({ updated: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: 'Database operation failed' });
  }
});

connectDB().then(() => {
  require('./phase7_routes')(app, () => db);   // Phase 7: cursor, functions, trigger, event

  app.listen(PORT, HOST, () => {
    console.log(`\n🚀 Server running at: http://localhost:${PORT}`);
    console.log(`📊 API endpoints:`);
    console.log(`   http://localhost:${PORT}/api/requests`);
    console.log(`   http://localhost:${PORT}/api/assets`);
    console.log(`   http://localhost:${PORT}/api/workers`);
    console.log(`   http://localhost:${PORT}/api/stats`);
    console.log(`   http://localhost:${PORT}/api/cursor-demo`);
  });
}).catch(() => process.exit(1));

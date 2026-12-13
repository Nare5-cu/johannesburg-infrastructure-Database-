// phase7_routes.js
// Node.js alternative to Atlas App Services for Phase 7.
// Use this if Functions / Triggers are no longer available in your Atlas project.
//
// Setup:   npm install node-cron
// Usage:   in server.js, AFTER connectDB() has set `db`, add:
//            require('./phase7_routes')(app, () => db);
//
// Keep your Atlas password out of this file. Put it in an environment
// variable (ATLAS_URI) and never commit it to GitHub.

const cron = require('node-cron');

// ---- Step 7.2 / 7.3: FUNCTIONS (plain JavaScript) ----
function requestLabel(status) {
  switch (status) {
    case 'Pending':   return 'Still Open';
    case 'Approved':  return 'In Progress';
    case 'Completed': return 'Closed';
    case 'Declined':  return 'Rejected';
    default:          return 'Unknown';
  }
}

function conditionLevel(condition) {
  switch (condition) {
    case 'Poor': return 'High Risk';
    case 'Fair': return 'Medium Risk';
    case 'Good': return 'Low Risk';
    default:     return 'Unknown';
  }
}

module.exports = function (app, getDb) {
  // ---- Step 7.1: CURSOR ----
  app.get('/api/cursor-demo', async (req, res) => {
    try {
      const cursor = getDb().collection('maintenance_requests')
      .find({ status: 'Pending' })
      .sort({ date_logged: 1 });
    const documents = [];
    while (await cursor.hasNext()) documents.push(await cursor.next());
    await cursor.close();
      res.json({ cursor_filter: { status: 'Pending' }, documents_fetched: documents.length, documents });
    } catch (err) {
      res.status(500).json({ error: 'Cursor query failed' });
    }
  });

  // Test the functions in the browser:
  //   /api/request-label/Pending     -> "Still Open"
  //   /api/condition-level/Poor      -> "High Risk"
  app.get('/api/request-label/:status', (req, res) =>
    res.json({ input: req.params.status, result: requestLabel(req.params.status) }));
  app.get('/api/condition-level/:condition', (req, res) =>
    res.json({ input: req.params.condition, result: conditionLevel(req.params.condition) }));

  // ---- Step 7.4: TRIGGER (change stream -> maintenance_log) ----
  // Needs Atlas (a replica set), which you already have.
  const requests = getDb().collection('maintenance_requests');
  const log = getDb().collection('maintenance_log');
  if (process.env.ENABLE_AUDIT_DEMO === 'true') {
  const stream = requests.watch([{ $match: { operationType: 'update' } }],
                                { fullDocument: 'updateLookup' });
  stream.on('change', async (ev) => {
    try {
      await log.insertOne({
      request_id:     ev.documentKey._id,
      action:         'UPDATE',
      new_status:     ev.fullDocument ? ev.fullDocument.status : null,
      changed_fields: Object.keys(ev.updateDescription.updatedFields || {}),
      changed_at:     new Date()
      });
    } catch (err) {
      console.error('Audit log write failed');
    }
  });
  stream.on('error', () => console.error('Change stream unavailable'));
  }

  // ---- Step 7.5: EVENT (nightly job at midnight, Johannesburg time) ----
  if (process.env.ENABLE_AUTO_CLOSE_DEMO === 'true') {
  cron.schedule('0 0 * * *', async () => {
    try {
    const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const cutoffText = cutoff.toISOString().slice(0, 10);
    const r = await requests.updateMany(
      { status: 'Pending', $or: [{ date_logged: { $lt: cutoff } }, { date_logged: { $lt: cutoffText } }] },
      { $set: { status: 'Closed', request_label: 'Closed', date_closed: new Date() } });
    console.log('Auto-closed requests:', r.modifiedCount);
    } catch (err) {
      console.error('Scheduled maintenance update failed');
    }
  }, { timezone: 'Africa/Johannesburg' });
  }
};

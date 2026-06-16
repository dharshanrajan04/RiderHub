import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase, runQuery, getQuery, allQuery } from './database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ limit: '15mb', extended: true }));

// Initialize database on startup
initializeDatabase().then(() => {
  console.log('✅ Database initialized successfully');
}).catch(err => {
  console.error('❌ Database initialization failed:', err);
});

// ==================== TRIPS ENDPOINTS ====================

// Get all trips
app.get('/api/trips', async (req, res) => {
  try {
    const trips = await allQuery('SELECT * FROM trips');
    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single trip
app.get('/api/trips/:id', async (req, res) => {
  try {
    const trip = await getQuery('SELECT * FROM trips WHERE id = ?', [req.params.id]);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new trip
app.post('/api/trips', async (req, res) => {
  try {
    const { id, name, distance, riders, altitude, days, hours, mins, status, map_link, date, time, stay, budget } = req.body;
    await runQuery(
      `INSERT INTO trips (id, name, distance, riders, altitude, days, hours, mins, status, map_link, date, time, stay, budget) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, name, distance, riders, altitude, days, hours, mins, status, map_link, date || null, time || null, stay || null, budget !== undefined ? budget : null]
    );
    res.json({ success: true, message: 'Trip created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update trip
app.put('/api/trips/:id', async (req, res) => {
  try {
    const { name, distance, riders, altitude, days, hours, mins, status, map_link, date, time, stay, budget } = req.body;
    await runQuery(
      `UPDATE trips SET name = ?, distance = ?, riders = ?, altitude = ?, days = ?, hours = ?, mins = ?, status = ?, map_link = ?, date = ?, time = ?, stay = ?, budget = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [name, distance, riders, altitude, days, hours, mins, status, map_link, date !== undefined ? date : null, time !== undefined ? time : null, stay !== undefined ? stay : null, budget !== undefined ? budget : null, req.params.id]
    );
    res.json({ success: true, message: 'Trip updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete trip
app.delete('/api/trips/:id', async (req, res) => {
  try {
    await runQuery('DELETE FROM trips WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Trip deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== RIDERS ENDPOINTS ====================

// Get all riders
app.get('/api/riders', async (req, res) => {
  try {
    const riders = await allQuery('SELECT * FROM riders');
    res.json(riders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single rider
app.get('/api/riders/:id', async (req, res) => {
  try {
    const rider = await getQuery('SELECT * FROM riders WHERE id = ?', [req.params.id]);
    if (!rider) return res.status(404).json({ error: 'Rider not found' });
    res.json(rider);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create rider
app.post('/api/riders', async (req, res) => {
  try {
    const { id, name, tier, speed, status, profile_pic, phone, location, aboutme, emergency_contact_name, emergency_contact_phone } = req.body;
    await runQuery(
      `INSERT INTO riders (id, name, tier, speed, status, profile_pic, phone, location, aboutme, emergency_contact_name, emergency_contact_phone) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, name, tier, speed, status, profile_pic, phone, location, aboutme, emergency_contact_name || '', emergency_contact_phone || '']
    );
    res.json({ success: true, message: 'Rider created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update rider profile
app.put('/api/riders/:id', async (req, res) => {
  try {
    const { name, tier, speed, status, profile_pic, phone, location, aboutme, emergency_contact_name, emergency_contact_phone } = req.body;
    
    // Fetch current profile to resolve/preserve values
    const currentRider = await getQuery('SELECT * FROM riders WHERE id = ?', [req.params.id]);
    if (!currentRider) return res.status(404).json({ error: 'Rider not found' });

    const updatedName = name !== undefined ? name : currentRider.name;
    const updatedTier = tier !== undefined ? tier : currentRider.tier;
    const updatedSpeed = speed !== undefined ? speed : currentRider.speed;
    const updatedStatus = status !== undefined ? status : currentRider.status;
    const updatedProfilePic = profile_pic !== undefined ? profile_pic : currentRider.profile_pic;
    const updatedPhone = phone !== undefined ? phone : currentRider.phone;
    const updatedLocation = location !== undefined ? location : currentRider.location;
    const updatedAboutme = aboutme !== undefined ? aboutme : currentRider.aboutme;
    const updatedEmergencyName = emergency_contact_name !== undefined ? emergency_contact_name : currentRider.emergency_contact_name;
    const updatedEmergencyPhone = emergency_contact_phone !== undefined ? emergency_contact_phone : currentRider.emergency_contact_phone;

    await runQuery(
      `UPDATE riders SET name = ?, tier = ?, speed = ?, status = ?, profile_pic = ?, phone = ?, location = ?, aboutme = ?, emergency_contact_name = ?, emergency_contact_phone = ? WHERE id = ?`,
      [updatedName, updatedTier, updatedSpeed, updatedStatus, updatedProfilePic, updatedPhone, updatedLocation, updatedAboutme, updatedEmergencyName, updatedEmergencyPhone, req.params.id]
    );
    res.json({ success: true, message: 'Rider updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== BIKES ENDPOINTS ====================

// Get all bikes
app.get('/api/bikes', async (req, res) => {
  try {
    const bikes = await allQuery('SELECT * FROM bikes');
    res.json(bikes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get bikes by owner
app.get('/api/bikes/owner/:owner_id', async (req, res) => {
  try {
    const bikes = await allQuery('SELECT * FROM bikes WHERE owner_id = ?', [req.params.owner_id]);
    res.json(bikes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create bike
app.post('/api/bikes', async (req, res) => {
  try {
    const { id, name, cc, package: pkg, mode, owner_id, brand, model, year, photo, is_primary } = req.body;
    await runQuery(
      `INSERT INTO bikes (id, name, cc, package, mode, owner_id, brand, model, year, photo, is_primary) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, name, cc, pkg, mode, owner_id, brand, model, year, photo, is_primary || 0]
    );
    res.json({ success: true, message: 'Bike created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Set bike as primary
app.put('/api/bikes/:id/primary', async (req, res) => {
  try {
    const bike = await getQuery('SELECT owner_id FROM bikes WHERE id = ?', [req.params.id]);
    if (!bike) return res.status(404).json({ error: 'Bike not found' });
    
    // Set is_primary = 0 for all of this owner's bikes
    await runQuery('UPDATE bikes SET is_primary = 0 WHERE owner_id = ?', [bike.owner_id]);
    // Set this bike as primary
    await runQuery('UPDATE bikes SET is_primary = 1 WHERE id = ?', [req.params.id]);
    
    res.json({ success: true, message: 'Bike set as primary' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete bike
app.delete('/api/bikes/:id', async (req, res) => {
  try {
    await runQuery('DELETE FROM bikes WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Bike deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== TELEMETRY ENDPOINTS ====================

// Get telemetry data
app.get('/api/telemetry/:trip_id', async (req, res) => {
  try {
    const telemetry = await allQuery(
      `SELECT * FROM telemetry WHERE trip_id = ? ORDER BY timestamp DESC LIMIT 100`,
      [req.params.trip_id]
    );
    res.json(telemetry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Record telemetry data
app.post('/api/telemetry', async (req, res) => {
  try {
    const { trip_id, rider_id, speed, elevation, temperature, signal_strength, sync_latency } = req.body;
    await runQuery(
      `INSERT INTO telemetry (trip_id, rider_id, speed, elevation, temperature, signal_strength, sync_latency) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [trip_id, rider_id, speed, elevation, temperature, signal_strength, sync_latency]
    );
    res.json({ success: true, message: 'Telemetry recorded' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== EXPENSES ENDPOINTS ====================

// Get trip expenses
app.get('/api/expenses/:trip_id', async (req, res) => {
  try {
    const expenses = await allQuery(
      `SELECT * FROM expenses WHERE trip_id = ?`,
      [req.params.trip_id]
    );
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add expense
app.post('/api/expenses', async (req, res) => {
  try {
    const { id, trip_id, amount, category, description, created_by } = req.body;
    await runQuery(
      `INSERT INTO expenses (id, trip_id, amount, category, description, created_by) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, trip_id, amount, category, description, created_by]
    );
    res.json({ success: true, message: 'Expense added' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== TEAM ENDPOINTS ====================

// Get team members for trip
app.get('/api/team/:trip_id', async (req, res) => {
  try {
    const members = await allQuery(
      `SELECT r.* FROM riders r 
       JOIN team_members tm ON r.id = tm.rider_id 
       WHERE tm.trip_id = ?`,
      [req.params.trip_id]
    );
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add team member
app.post('/api/team', async (req, res) => {
  try {
    const { trip_id, rider_id } = req.body;
    await runQuery(
      `INSERT INTO team_members (trip_id, rider_id) VALUES (?, ?)`,
      [trip_id, rider_id]
    );
    res.json({ success: true, message: 'Team member added' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Remove team member
app.delete('/api/team/:trip_id/:rider_id', async (req, res) => {
  try {
    const { trip_id, rider_id } = req.params;
    await runQuery(
      `DELETE FROM team_members WHERE trip_id = ? AND rider_id = ?`,
      [trip_id, rider_id]
    );
    res.json({ success: true, message: 'Team member removed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ==================== PIT STOPS ENDPOINTS ====================

// Get pit stops for trip
app.get('/api/pit-stops/:trip_id', async (req, res) => {
  try {
    const stops = await allQuery(
      `SELECT * FROM pit_stops WHERE trip_id = ?`,
      [req.params.trip_id]
    );
    res.json(stops);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add pit stop
app.post('/api/pit-stops', async (req, res) => {
  try {
    const { id, trip_id, name, location, rating, review } = req.body;
    await runQuery(
      `INSERT INTO pit_stops (id, trip_id, name, location, rating, review) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, trip_id, name, location, rating, review]
    );
    res.json({ success: true, message: 'Pit stop added' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== EXPENSES ENDPOINTS ====================

// Get all expenses for a trip
app.get('/api/expenses/:trip_id', async (req, res) => {
  try {
    const expenses = await allQuery(
      `SELECT e.*, r.name as rider_name 
       FROM expenses e 
       LEFT JOIN riders r ON e.created_by = r.id 
       WHERE e.trip_id = ? 
       ORDER BY e.created_at DESC`,
      [req.params.trip_id]
    );
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all expenses (all trips)
app.get('/api/expenses', async (req, res) => {
  try {
    const expenses = await allQuery(
      `SELECT e.*, r.name as rider_name 
       FROM expenses e 
       LEFT JOIN riders r ON e.created_by = r.id 
       ORDER BY e.created_at DESC`
    );
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add expense
app.post('/api/expenses', async (req, res) => {
  try {
    const { id, trip_id, amount, category, description, created_by } = req.body;
    if (!id || !trip_id || !amount || !category || !created_by) {
      return res.status(400).json({ error: 'id, trip_id, amount, category and created_by are required' });
    }
    await runQuery(
      `INSERT INTO expenses (id, trip_id, amount, category, description, created_by) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, trip_id, amount, category, description || '', created_by]
    );
    res.json({ success: true, message: 'Expense recorded' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete expense
app.delete('/api/expenses/:id', async (req, res) => {
  try {
    await runQuery('DELETE FROM expenses WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== BUDGET ENDPOINTS ====================

// Get budget for a trip
app.get('/api/budget/:trip_id', async (req, res) => {
  try {
    const budget = await getQuery(
      'SELECT * FROM trip_budgets WHERE trip_id = ?',
      [req.params.trip_id]
    );
    res.json(budget || { trip_id: req.params.trip_id, total_budget: 80000 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Set / update budget for a trip (upsert)
app.post('/api/budget', async (req, res) => {
  try {
    const { trip_id, total_budget } = req.body;
    if (!trip_id || total_budget === undefined) {
      return res.status(400).json({ error: 'trip_id and total_budget are required' });
    }
    await runQuery(
      `INSERT INTO trip_budgets (trip_id, total_budget, updated_at)
       VALUES (?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(trip_id) DO UPDATE SET total_budget = excluded.total_budget, updated_at = CURRENT_TIMESTAMP`,
      [trip_id, parseFloat(total_budget)]
    );
    res.json({ success: true, message: 'Budget saved', total_budget });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== POI REPORTS ENDPOINTS ====================

// Get all POI reports (newest first)
app.get('/api/poi-reports', async (req, res) => {
  try {
    const reports = await allQuery(
      `SELECT p.*, r.name as reporter_name 
       FROM poi_reports p 
       LEFT JOIN riders r ON p.reported_by = r.id 
       ORDER BY p.created_at DESC`
    );
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single POI report
app.get('/api/poi-reports/:id', async (req, res) => {
  try {
    const report = await getQuery('SELECT * FROM poi_reports WHERE id = ?', [req.params.id]);
    if (!report) return res.status(404).json({ error: 'POI report not found' });
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create POI report
app.post('/api/poi-reports', async (req, res) => {
  try {
    const { id, name, type, location_link, notes, rating, reported_by } = req.body;
    if (!id || !name || !type || !reported_by) {
      return res.status(400).json({ error: 'id, name, type and reported_by are required' });
    }
    await runQuery(
      `INSERT INTO poi_reports (id, name, type, location_link, notes, rating, reported_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, name, type, location_link || '', notes || '', rating || 0, reported_by]
    );
    res.json({ success: true, message: 'POI report saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update POI report
app.put('/api/poi-reports/:id', async (req, res) => {
  try {
    const { name, type, location_link, notes, rating } = req.body;
    await runQuery(
      `UPDATE poi_reports SET name = ?, type = ?, location_link = ?, notes = ?, rating = ? WHERE id = ?`,
      [name, type, location_link || '', notes || '', rating || 0, req.params.id]
    );
    res.json({ success: true, message: 'POI report updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete POI report
app.delete('/api/poi-reports/:id', async (req, res) => {
  try {
    await runQuery('DELETE FROM poi_reports WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'POI report deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== BIKE SERVICE & STATUS ENDPOINTS ====================

// Get all service records for a bike
app.get('/api/bikes/:id/service-logs', async (req, res) => {
  try {
    const logs = await allQuery(
      'SELECT * FROM service_logs WHERE bike_id = ? ORDER BY date DESC, created_at DESC',
      [req.params.id]
    );
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a service record for a bike
app.post('/api/bikes/:id/service-logs', async (req, res) => {
  try {
    const { id, type, date, mileage, next_km, cost, notes } = req.body;
    if (!id || !type || !date) {
      return res.status(400).json({ error: 'id, type, and date are required' });
    }
    await runQuery(
      `INSERT INTO service_logs (id, bike_id, type, date, mileage, next_km, cost, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, req.params.id, type, date, mileage ? parseInt(mileage) : null, next_km ? parseInt(next_km) : null, cost ? parseFloat(cost) : null, notes || '']
    );
    res.json({ success: true, message: 'Service log saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update an existing service record
app.put('/api/bikes/:id/service-logs/:log_id', async (req, res) => {
  try {
    const { type, date, mileage, next_km, cost, notes } = req.body;
    await runQuery(
      `UPDATE service_logs SET type = ?, date = ?, mileage = ?, next_km = ?, cost = ?, notes = ? WHERE id = ? AND bike_id = ?`,
      [type, date, mileage ? parseInt(mileage) : null, next_km ? parseInt(next_km) : null, cost ? parseFloat(cost) : null, notes || '', req.params.log_id, req.params.id]
    );
    res.json({ success: true, message: 'Service log updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a service record
app.delete('/api/bikes/:id/service-logs/:log_id', async (req, res) => {
  try {
    await runQuery('DELETE FROM service_logs WHERE id = ? AND bike_id = ?', [req.params.log_id, req.params.id]);
    res.json({ success: true, message: 'Service log deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a bike's odometer
app.put('/api/bikes/:id/odometer', async (req, res) => {
  try {
    const { odometer } = req.body;
    if (odometer === undefined) {
      return res.status(400).json({ error: 'odometer is required' });
    }
    await runQuery('UPDATE bikes SET odometer = ? WHERE id = ?', [parseInt(odometer), req.params.id]);
    res.json({ success: true, message: 'Bike odometer updated', odometer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a bike's active performance mode
app.put('/api/bikes/:id/mode', async (req, res) => {
  try {
    const { mode } = req.body;
    if (!mode) {
      return res.status(400).json({ error: 'mode is required' });
    }
    await runQuery('UPDATE bikes SET mode = ? WHERE id = ?', [mode, req.params.id]);
    res.json({ success: true, message: 'Bike mode updated', mode });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== DOCUMENTS ENDPOINTS ====================

// Get all documents for a rider
app.get('/api/documents/rider/:rider_id', async (req, res) => {
  try {
    const docs = await allQuery(
      'SELECT * FROM documents WHERE rider_id = ? ORDER BY uploaded_at DESC',
      [req.params.rider_id]
    );
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new document
app.post('/api/documents', async (req, res) => {
  try {
    const { id, rider_id, type, title, file_data, file_name } = req.body;
    if (!id || !rider_id || !type || !title) {
      return res.status(400).json({ error: 'id, rider_id, type, and title are required' });
    }
    await runQuery(
      `INSERT INTO documents (id, rider_id, type, title, file_data, file_name)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, rider_id, type, title, file_data || '', file_name || '']
    );
    res.json({ success: true, message: 'Document saved successfully', id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a document
app.delete('/api/documents/:id', async (req, res) => {
  try {
    await runQuery('DELETE FROM documents WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Document deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== HEALTH CHECK ====================

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running', timestamp: new Date().toISOString() });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`✅ RiderHub API Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: SQLite with comprehensive schema`);
  console.log(`🔗 API endpoints ready at /api/*`);
});

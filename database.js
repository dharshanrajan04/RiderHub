import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';

let db;

export async function initializeDatabase() {
  return new Promise((resolve, reject) => {
    const dbDir = path.resolve('db');
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }

    const dbPath = path.join(dbDir, 'riderhub.db');
    
    db = new sqlite3.Database(dbPath, async (err) => {
      if (err) {
        console.error('❌ Failed to connect to SQLite database:', err);
        return reject(err);
      }
      
      console.log('✅ Connected to SQLite database:', dbPath);
      
      try {
        // Run PRAGMA to enable foreign keys
        await runRaw('PRAGMA foreign_keys = ON');
        
        // Create tables using SQLite dialect
        await runRaw(`
          CREATE TABLE IF NOT EXISTS trips (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            distance TEXT NOT NULL,
            riders TEXT NOT NULL,
            altitude TEXT NOT NULL,
            days TEXT NOT NULL,
            hours TEXT NOT NULL,
            mins TEXT NOT NULL,
            status TEXT NOT NULL,
            date TEXT,
            time TEXT,
            stay TEXT,
            budget REAL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          );
        `);
        
        await runRaw(`
          CREATE TABLE IF NOT EXISTS riders (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            tier TEXT NOT NULL,
            speed TEXT,
            status TEXT,
            profile_pic TEXT,
            phone TEXT,
            location TEXT,
            aboutme TEXT,
            emergency_contact_name TEXT,
            emergency_contact_phone TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          );
        `);
        
        try {
          await runRaw(`ALTER TABLE riders ADD COLUMN emergency_contact_name TEXT`);
        } catch (e) {
          // Column may already exist
        }
        try {
          await runRaw(`ALTER TABLE riders ADD COLUMN emergency_contact_phone TEXT`);
        } catch (e) {
          // Column may already exist
        }
        try {
          await runRaw(`ALTER TABLE trips ADD COLUMN map_link TEXT`);
        } catch (e) {
          // Column may already exist
        }
        try {
          await runRaw(`ALTER TABLE trips ADD COLUMN date TEXT`);
        } catch (e) {
          // Column may already exist
        }
        try {
          await runRaw(`ALTER TABLE trips ADD COLUMN time TEXT`);
        } catch (e) {
          // Column may already exist
        }
        try {
          await runRaw(`ALTER TABLE trips ADD COLUMN stay TEXT`);
        } catch (e) {
          // Column may already exist
        }
        try {
          await runRaw(`ALTER TABLE trips ADD COLUMN budget REAL`);
        } catch (e) {
          // Column may already exist
        }
        
        await runRaw(`
          CREATE TABLE IF NOT EXISTS bikes (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            cc TEXT NOT NULL,
            package TEXT NOT NULL,
            mode TEXT NOT NULL,
            owner_id TEXT NOT NULL,
            brand TEXT,
            model TEXT,
            year INTEGER,
            photo TEXT,
            is_primary INTEGER DEFAULT 0,
            odometer INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (owner_id) REFERENCES riders(id) ON DELETE CASCADE
          );
        `);
        
        try {
          await runRaw(`ALTER TABLE bikes ADD COLUMN odometer INTEGER DEFAULT 0`);
        } catch (e) {
          // Column may already exist
        }

        await runRaw(`
          CREATE TABLE IF NOT EXISTS service_logs (
            id TEXT PRIMARY KEY,
            bike_id TEXT NOT NULL,
            type TEXT NOT NULL,
            date TEXT NOT NULL,
            mileage INTEGER,
            next_km INTEGER,
            cost REAL,
            notes TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (bike_id) REFERENCES bikes(id) ON DELETE CASCADE
          );
        `);

        await runRaw(`
          CREATE TABLE IF NOT EXISTS telemetry (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            trip_id TEXT NOT NULL,
            rider_id TEXT NOT NULL,
            speed TEXT,
            elevation TEXT,
            temperature TEXT,
            signal_strength TEXT,
            sync_latency TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
            FOREIGN KEY (rider_id) REFERENCES riders(id) ON DELETE CASCADE
          );
        `);

        await runRaw(`
          CREATE TABLE IF NOT EXISTS expenses (
            id TEXT PRIMARY KEY,
            trip_id TEXT NOT NULL,
            amount TEXT NOT NULL,
            category TEXT NOT NULL,
            description TEXT,
            created_by TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
            FOREIGN KEY (created_by) REFERENCES riders(id) ON DELETE CASCADE
          );
        `);

        await runRaw(`
          CREATE TABLE IF NOT EXISTS team_members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            trip_id TEXT NOT NULL,
            rider_id TEXT NOT NULL,
            joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
            FOREIGN KEY (rider_id) REFERENCES riders(id) ON DELETE CASCADE,
            UNIQUE(trip_id, rider_id)
          );
        `);

        await runRaw(`
          CREATE TABLE IF NOT EXISTS pit_stops (
            id TEXT PRIMARY KEY,
            trip_id TEXT NOT NULL,
            name TEXT NOT NULL,
            location TEXT,
            rating TEXT,
            review TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
          );
        `);

        await runRaw(`
          CREATE TABLE IF NOT EXISTS poi_reports (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            type TEXT NOT NULL,
            location_link TEXT,
            notes TEXT,
            rating INTEGER DEFAULT 0,
            reported_by TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (reported_by) REFERENCES riders(id) ON DELETE CASCADE
          );
        `);

        await runRaw(`
          CREATE TABLE IF NOT EXISTS trip_budgets (
            trip_id TEXT PRIMARY KEY,
            total_budget REAL DEFAULT 0,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
          );
        `);

        await runRaw(`
          CREATE TABLE IF NOT EXISTS documents (
            id TEXT PRIMARY KEY,
            rider_id TEXT NOT NULL,
            type TEXT NOT NULL,
            title TEXT NOT NULL,
            file_data TEXT,
            file_name TEXT,
            uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (rider_id) REFERENCES riders(id) ON DELETE CASCADE
          );
        `);

        resolve();
      } catch (tableErr) {
        reject(tableErr);
      }
    });
  });
}

function runRaw(sql) {
  return new Promise((resolve, reject) => {
    db.run(sql, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

export function getDB() {
  return db;
}

export async function runQuery(query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

export async function getQuery(query, params = []) {
  return new Promise((resolve, reject) => {
    db.get(query, params, (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

export async function allQuery(query, params = []) {
  return new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

export default db;

# RiderHub SQLite Database Setup

## 📊 Database Architecture

RiderHub uses SQLite for local data persistence with the following tables:

### Tables Overview

#### 1. **trips**
- `id` (TEXT, PRIMARY KEY) - Unique trip identifier
- `name` (TEXT) - Trip name
- `distance` (TEXT) - Total distance
- `riders` (TEXT) - Number of riders
- `altitude` (TEXT) - Max altitude
- `days`, `hours`, `mins` (TEXT) - Duration
- `status` (TEXT) - Trip status (Pre-Flight, Active, Scheduled)
- `created_at`, `updated_at` (DATETIME)

#### 2. **riders**
- `id` (TEXT, PRIMARY KEY) - Unique rider identifier
- `name` (TEXT) - Rider name
- `tier` (TEXT) - Skill tier (EXPERT, ADVANCED, INTERMEDIATE)
- `speed` (TEXT) - Current speed
- `status` (TEXT) - Rider status (Active, Offline)
- `profile_pic` (TEXT) - Profile picture URL
- `created_at` (DATETIME)

#### 3. **bikes**
- `id` (TEXT, PRIMARY KEY) - Unique bike identifier
- `name` (TEXT) - Bike model name
- `cc` (TEXT) - Engine displacement (cc)
- `package` (TEXT) - Package type (M-PKG, RACE, STREET)
- `mode` (TEXT) - Riding mode (PRO MODE, TRACK MODE, SPORT MODE)
- `owner_id` (FOREIGN KEY) - Links to riders table
- `created_at` (DATETIME)

#### 4. **telemetry**
- `id` (INTEGER, PRIMARY KEY AUTOINCREMENT) - Auto-incrementing ID
- `trip_id` (FOREIGN KEY) - Links to trips
- `rider_id` (FOREIGN KEY) - Links to riders
- `speed`, `elevation`, `temperature` (TEXT) - Real-time data
- `signal_strength`, `sync_latency` (TEXT) - Connection metrics
- `timestamp` (DATETIME)

#### 5. **expenses**
- `id` (TEXT, PRIMARY KEY) - Unique expense identifier
- `trip_id` (FOREIGN KEY) - Links to trips
- `amount` (TEXT) - Expense amount
- `category` (TEXT) - Fuel, Accommodation, Food, etc.
- `description` (TEXT) - Expense details
- `created_by` (FOREIGN KEY) - Rider who created expense
- `created_at` (DATETIME)

#### 6. **team_members**
- `id` (INTEGER, PRIMARY KEY AUTOINCREMENT)
- `trip_id` (FOREIGN KEY) - Links to trips
- `rider_id` (FOREIGN KEY) - Links to riders
- `joined_at` (DATETIME)
- UNIQUE constraint on (trip_id, rider_id)

#### 7. **pit_stops**
- `id` (TEXT, PRIMARY KEY) - Unique pit stop identifier
- `trip_id` (FOREIGN KEY) - Links to trips
- `name` (TEXT) - Location name
- `location` (TEXT) - Address/Country
- `rating` (TEXT) - Customer rating
- `review` (TEXT) - Review text
- `created_at` (DATETIME)

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Seed Database with Initial Data
```bash
npm run seed
```

This will:
- Create the SQLite database file at `./db/riderhub.db`
- Initialize all tables with proper schema
- Populate with sample data (4 trips, 4 riders, 4 bikes, etc.)

### 3. Start Backend Server
```bash
npm run server
```

Server will run on `http://localhost:3000`

### 4. Run Frontend Dev Server (in another terminal)
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### 5. Combined Development (Optional)
```bash
npm install concurrently
npm run dev:full
```

This runs both server and frontend simultaneously.

## 📡 API Endpoints

### Trips
- `GET /api/trips` - Get all trips
- `GET /api/trips/:id` - Get single trip
- `POST /api/trips` - Create new trip
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Riders
- `GET /api/riders` - Get all riders
- `GET /api/riders/:id` - Get single rider
- `POST /api/riders` - Create rider
- `PUT /api/riders/:id` - Update rider profile

### Bikes
- `GET /api/bikes` - Get all bikes
- `GET /api/bikes/owner/:owner_id` - Get rider's bikes
- `POST /api/bikes` - Create new bike

### Telemetry
- `GET /api/telemetry/:trip_id` - Get trip telemetry data
- `POST /api/telemetry` - Record new telemetry data

### Team
- `GET /api/team/:trip_id` - Get team members for trip
- `POST /api/team` - Add member to trip

### Expenses
- `GET /api/expenses/:trip_id` - Get trip expenses
- `POST /api/expenses` - Add expense to trip

### Pit Stops
- `GET /api/pit-stops/:trip_id` - Get pit stops for trip
- `POST /api/pit-stops` - Add pit stop

### Health
- `GET /api/health` - Server health check

## 🔧 Configuration

Edit `.env` file to customize:
```env
PORT=3000
NODE_ENV=development
DATABASE_PATH=./db/riderhub.db
```

## 📁 File Structure
```
stitch_riderhub_private_companion/
├── server.js          # Express API server
├── database.js        # SQLite setup & utilities
├── seed.js            # Database seed script
├── .env               # Environment variables
├── db/
│   └── riderhub.db    # SQLite database file (created after seed)
├── package.json       # Dependencies
└── ...
```

## 🗄️ Database File Location
- Default: `./db/riderhub.db`
- The database file is created automatically when you run `npm run seed`
- All data persists between server restarts

## 💡 Usage Examples

### Fetch All Trips from Frontend
```javascript
const trips = await fetch('http://localhost:3000/api/trips').then(r => r.json());
```

### Update a Rider Profile
```javascript
await fetch('http://localhost:3000/api/riders/rider-marc', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'MARC UPDATED', tier: 'EXPERT' })
});
```

### Record Telemetry Data
```javascript
await fetch('http://localhost:3000/api/telemetry', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    trip_id: 'coastal-highway',
    rider_id: 'rider-marc',
    speed: '98 km/h',
    elevation: '2,148 m',
    temperature: '14 °C'
  })
});
```

## 🔍 Database Inspection

To view the database directly:
```bash
# Using sqlite3 CLI
sqlite3 db/riderhub.db

# List all tables
.tables

# View table schema
.schema trips

# Query data
SELECT * FROM trips;
```

## ✨ Features
- ✅ Full CRUD operations for all entities
- ✅ Foreign key constraints for data integrity
- ✅ Automatic timestamps (created_at, updated_at)
- ✅ CORS enabled for frontend integration
- ✅ RESTful API design
- ✅ Comprehensive error handling
- ✅ Seed data for development

## 🛠️ Troubleshooting

### Database File Not Created
```bash
# Ensure db directory exists
mkdir -p db

# Re-run seed
npm run seed
```

### Port Already in Use
```bash
# Change PORT in .env
PORT=3001

# Restart server
npm run server
```

### CORS Issues
- Check that server is running on http://localhost:3000
- Frontend on http://localhost:5173 should work automatically
- Adjust CORS settings in server.js if needed

---

**Happy riding! 🏍️**

-- Create schema if not exists and select it
CREATE SCHEMA IF NOT EXISTS `mydb` DEFAULT CHARACTER SET utf8;
USE `mydb`;

-- ==========================================
-- 1. trips TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS trips (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  distance VARCHAR(50) NOT NULL,
  riders VARCHAR(50) NOT NULL,
  altitude VARCHAR(50) NOT NULL,
  days VARCHAR(10) NOT NULL,
  hours VARCHAR(10) NOT NULL,
  mins VARCHAR(10) NOT NULL,
  status VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================
-- 2. riders TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS riders (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  tier VARCHAR(50) NOT NULL,
  speed VARCHAR(50),
  status VARCHAR(50),
  profile_pic TEXT,
  phone VARCHAR(50),
  location VARCHAR(255),
  aboutme TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================
-- 3. bikes TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS bikes (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  cc VARCHAR(50) NOT NULL,
  package VARCHAR(50) NOT NULL,
  mode VARCHAR(50) NOT NULL,
  owner_id VARCHAR(50) NOT NULL,
  brand VARCHAR(100),
  model VARCHAR(100),
  year INT,
  photo TEXT,
  is_primary INT DEFAULT 0,
  odometer INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES riders(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- 3a. service_logs TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS service_logs (
  id VARCHAR(50) PRIMARY KEY,
  bike_id VARCHAR(50) NOT NULL,
  type VARCHAR(100) NOT NULL,
  date VARCHAR(50) NOT NULL,
  mileage INT,
  next_km INT,
  cost DOUBLE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bike_id) REFERENCES bikes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- 4. telemetry TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS telemetry (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id VARCHAR(50) NOT NULL,
  rider_id VARCHAR(50) NOT NULL,
  speed VARCHAR(50),
  elevation VARCHAR(50),
  temperature VARCHAR(50),
  signal_strength VARCHAR(50),
  sync_latency VARCHAR(50),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
  FOREIGN KEY (rider_id) REFERENCES riders(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- 5. expenses TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS expenses (
  id VARCHAR(50) PRIMARY KEY,
  trip_id VARCHAR(50) NOT NULL,
  amount VARCHAR(50) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  created_by VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES riders(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- 6. team_members TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS team_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id VARCHAR(50) NOT NULL,
  rider_id VARCHAR(50) NOT NULL,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
  FOREIGN KEY (rider_id) REFERENCES riders(id) ON DELETE CASCADE,
  UNIQUE(trip_id, rider_id)
) ENGINE=InnoDB;

-- ==========================================
-- 7. pit_stops TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS pit_stops (
  id VARCHAR(50) PRIMARY KEY,
  trip_id VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  rating VARCHAR(10),
  review TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- SEED DATA
-- ==========================================

-- Seed Trips
INSERT IGNORE INTO trips (id, name, distance, riders, altitude, days, hours, mins, status) VALUES 
('trans-alpine', 'Trans-Alpine Crossing', '1,240 KM', '8 RIDERS', '2.8K M', '04', '12', '45', 'Pre-Flight'),
('coastal-highway', 'Coastal Highway Rush', '856 KM', '5 RIDERS', '450 M', '02', '08', '30', 'Active'),
('desert-expedition', 'Desert Expedition', '2,100 KM', '12 RIDERS', '1.2K M', '07', '18', '15', 'Scheduled'),
('mountain-loop', 'Mountain Loop Adventure', '650 KM', '4 RIDERS', '3.1K M', '03', '14', '20', 'Pre-Flight');

-- Seed Riders
INSERT IGNORE INTO riders (id, name, tier, speed, status, profile_pic, phone, location, aboutme) VALUES 
('rider-marc', 'Marcus Vane', 'EXPERT', '98 km/h', 'Active', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWg3XvqYqvEdOd1TV6TfudO3O3Sa7ZeaWwK3nPDk3SUUfYFKvVtEbj8ZeGPTpapwdF9MrKLYvNjq5sGigv5tH20DiNiiW3DBA06Kd81TP8fBlsm4USMuzbkSLFNoigUBC5ihOuoSbbzIDVpiQCwE1U00Y_YxIEZBVyBbfLCWS6Z1ISvCoB9t7R2VcpW_u-LfeFcc71pedcAn58I9kq0BLcHRRzBj8e7H3dKluKcMpZoU4uAKzLpgldrgyATmTyyFrADptSvX1l5_QN', '+1 (555) 019-9988', 'Milan, Italy', 'Alpine Explorer. Experienced tour leader.'),
('rider-sara', 'SARA', 'ADVANCED', '94 km/h', 'Active', 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-1qdWJZnNO1eDt-QV1mtIGOShauClxrplMlO6dPEz5w3Qb-Od8EXZnMWu-Oltv_Fkeoz-i0DS75BNcE9kMlVA5wn3oKoccthbsn6dLj1H3500VO-jlTz1Qe4cnJevz8zrthRRmEtNakvxkyiE2FpBbQm2ozkAmEM1mA_n4VlVNZ6HubzL7JAhr25-PPUTADDUzflpXP8-mKhDU9plisdm50EDZie0JUCofOIO1wVvESUqWRZWxzqIZjaWhyYr3CRC0zAAZGHGjZ7E', '+1 (555) 019-7755', 'Lisbon, Portugal', 'Track day enthusiast. Speed is secondary, precision is everything.'),
('rider-elias', 'ELIAS', 'INTERMEDIATE', '85 km/h', 'Active', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjvvUvC5Jpoid5bngTBF5PIaGZinlYBMrkeWn8zibGcVLST8tN64tiWFh9J6n63DWAIdG_CJ4yGfXo-NYGK4wn8xbGCvzm77QbH4toOGdmODmxALFUIV1mgCOnd53ctKxMoCzsgwIQ6uLWzndfl9DnH9XbrYhtffKxToEM82TaCmG7LncGEcPvRKA5hQ9sKiDaOdBdktTDf7IFOF6SBYwHR-iW7Y3NEfpOmp-mlx7Zh6Q4ml5ia8BP4tPbh5tDQDHKWwRsIcvHhhzF', '+1 (555) 019-4433', 'Munich, Germany', 'Scenic route lover. Always searching for the next quiet pass.'),
('rider-alex', 'Alex Thorne', 'ADVANCED', '96 km/h', 'Offline', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwh44AHdQ-w4QYvxW0YAklSFL0gEzfbR_dz7SN8MYoUg-KAlPYqMFKJeFYkVgP073ZZi081WJz2k4d6ThCfSQsaa11Id4AToVOzNab7THlSr8JbULb4lK1QIe81ef1d3w073a7g7IwfdpLqyFcBiLGscLKvSISP3ZtL0HoZBMTGdE_xfuNHlv1ORpF2i6eIVm06f7phCSiRXmHqNkNmOAYNh6LNx9PWLxCnGOUUyiLLRxTH8UAEUsTUSuEgKjL9fLm9pSha3ApJAu6', '+1 (555) 019-2834', 'Stelvio Pass, Italy', 'Adventure rider seeking high-altitude passes and challenging off-road tracks. Always tracking precision metrics.'),
('rider-jaxson', 'Jaxson Thorne', 'MEMBER', '92 km/h', 'Active', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzE8K_M7a6a6MekLZzc-FD0c1Cd2BDLqvzqV4NQ4gFoQa7Xe5SHA7vda6o7Fzm-19-6-2t6kcDhLK4A_l25tzXDYvw0mQhq0PlBHwgMgqYCbl31diQN3eOnRxwUbWgd_MwfpDmdraes5DSOY70z6lLbQfyuGVhbxu1mGdoAbsl2qCoVgByQRmNKnd0K4gqK1UTyP4UWmBS-6rXSKrGABatvpa3kb-BWUqTjY4uOR9RCsJVbQU9qT7gCn8cTSUN2Y8Fsp6bz19oxi9j', '+1 (555) 019-1122', 'Geneva, Switzerland', 'Adventure rider. Specializing in gravel trails and endurance runs.'),
('rider-elena', 'Elena Rossi', 'PROSPECT', '90 km/h', 'Active', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRqQymdT5XlfCWa033spiJeE5If5vcPWo_05JrWtI03cVexlrjDD6hxr4vgopfxZ-1sbr6bM7VMFed_cNhasm1ErVtzD5_h5LXvEYxHcLnmQa2paGR39dds3nW0-tiNdvbnucP8H6PboZzuHmGHd2l5GMwwJ2OClh0LyCjM59VPruQlRx4lgV19T-GhSpJMl09srT1-6QH_BfkVZizu5bBwPQQEuF1MaZoEw3u-SFe59w8T1_pJ3ECEyHnznVzer-xGy-N8fOMB1EP', '+1 (555) 019-3344', 'Turin, Italy', 'Passionate explorer. Love seeking mountain roads and challenging environments.');

-- Seed Bikes
INSERT IGNORE INTO bikes (id, name, cc, package, mode, owner_id, brand, model, year, photo, is_primary) VALUES 
('bike-s1000', 'The S1000 Carbon', '999cc', 'M-PKG', 'PRO MODE', 'rider-marc', 'BMW', 'S1000 RR Carbon', 2023, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP12IF-QHZ5iTKjMO2Z8oUa5Kx6RZFiAdXPzoUlsK0sz5MqY1VOq26vI-YIH5HM-6v2OuTMQDTS_shJUF8BO3G6zw_o4Wvy4sdFPj-Uzs1zntuSe6GcGQ2RWYr_FyJ2Rk_91MmwpQIDU6aj_pLDacZEpFU5WEbsgYIYyN2b_Ky7UkD05MJ1S2GFWCMLnLe30YDxmQOdhIOjJQySlbkK_b1zR7laq5IocdD2J6d5-pHhj1582SUFcie5KpBaITNJTdUNlg_dPZDfzua', 1),
('bike-panigale', 'Panigale V4', '1103cc', 'RACE', 'TRACK MODE', 'rider-sara', 'Ducati', 'Panigale V4 S', 2024, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXUUwu0XynfW1KvxXtzQHWKVp_EnJQuZkxVAYuOUwcLs0IG9W64tP7xsiCkNNqlujn-nkig8a-kYBFhtmo_m0p4XdNspgyFnDcMBw8uRynFppKc0TmqbRoHsXMQHAo1qYXmrREf5J05YorVBhtiHIlqCMnW-QMLuBWuhQvBCmagCCAMgAHKNPvtA-j1H_jOq-2_RasBMEndaow09g7oPbzN-obeSdmk8D6mrgSnyVdLfd0l7YM66cJf-BLpD9Ns1tuDsINy7s9VgnH', 1),
('bike-cbr', 'CBR1000RR', '999cc', 'STREET', 'SPORT MODE', 'rider-elias', 'Honda', 'CBR1000RR-R Fireblade', 2022, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP12IF-QHZ5iTKjMO2Z8oUa5Kx6RZFiAdXPzoUlsK0sz5MqY1VOq26vI-YIH5HM-6v2OuTMQDTS_shJUF8BO3G6zw_o4Wvy4sdFPj-Uzs1zntuSe6GcGQ2RWYr_FyJ2Rk_91MmwpQIDU6aj_pLDacZEpFU5WEbsgYIYyN2b_Ky7UkD05MJ1S2GFWCMLnLe30YDxmQOdhIOjJQySlbkK_b1zR7laq5IocdD2J6d5-pHhj1582SUFcie5KpBaITNJTdUNlg_dPZDfzua', 1),
('bike-diavel', 'Ducati Diavel V4 Carbon', '1158cc', 'CARBON-ED', 'TOURING', 'rider-alex', 'Ducati', 'Diavel V4', 2023, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXUUwu0XynfW1KvxXtzQHWKVp_EnJQuZkxVAYuOUwcLs0IG9W64tP7xsiCkNNqlujn-nkig8a-kYBFhtmo_m0p4XdNspgyFnDcMBw8uRynFppKc0TmqbRoHsXMQHAo1qYXmrREf5J05YorVBhtiHIlqCMnW-QMLuBWuhQvBCmagCCAMgAHKNPvtA-j1H_jOq-2_RasBMEndaow09g7oPbzN-obeSdmk8D6mrgSnyVdLfd0l7YM66cJf-BLpD9Ns1tuDsINy7s9VgnH', 1),
('bike-gsxr', 'GSX-R1000', '999cc', 'RACE', 'PRO MODE', 'rider-alex', 'Suzuki', 'GSX-R1000', 2022, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP12IF-QHZ5iTKjMO2Z8oUa5Kx6RZFiAdXPzoUlsK0sz5MqY1VOq26vI-YIH5HM-6v2OuTMQDTS_shJUF8BO3G6zw_o4Wvy4sdFPj-Uzs1zntuSe6GcGQ2RWYr_FyJ2Rk_91MmwpQIDU6aj_pLDacZEpFU5WEbsgYIYyN2b_Ky7UkD05MJ1S2GFWCMLnLe30YDxmQOdhIOjJQySlbkK_b1zR7laq5IocdD2J6d5-pHhj1582SUFcie5KpBaITNJTdUNlg_dPZDfzua', 0),
('bike-jaxson', 'BMW R1250GS', '1254cc', 'TOURING', 'SPORT MODE', 'rider-jaxson', 'BMW', 'R1250GS', 2023, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzE8K_M7a6a6MekLZzc-FD0c1Cd2BDLqvzqV4NQ4gFoQa7Xe5SHA7vda6o7Fzm-19-6-2t6kcDhLK4A_l25tzXDYvw0mQhq0PlBHwgMgqYCbl31diQN3eOnRxwUbWgd_MwfpDmdraes5DSOY70z6lLbQfyuGVhbxu1mGdoAbsl2qCoVgByQRmNKnd0K4gqK1UTyP4UWmBS-6rXSKrGABatvpa3kb-BWUqTjY4uOR9RCsJVbQU9qT7gCn8cTSUN2Y8Fsp6bz19oxi9j', 1),
('bike-elena', 'BMW R1250GS', '1254cc', 'TOURING', 'RAIN MODE', 'rider-elena', 'BMW', 'R1250GS', 2022, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXUUwu0XynfW1KvxXtzQHWKVp_EnJQuZkxVAYuOUwcLs0IG9W64tP7xsiCkNNqlujn-nkig8a-kYBFhtmo_m0p4XdNspgyFnDcMBw8uRynFppKc0TmqbRoHsXMQHAo1qYXmrREf5J05YorVBhtiHIlqCMnW-QMLuBWuhQvBCmagCCAMgAHKNPvtA-j1H_jOq-2_RasBMEndaow09g7oPbzN-obeSdmk8D6mrgSnyVdLfd0l7YM66cJf-BLpD9Ns1tuDsINy7s9VgnH', 1);

-- Seed Team Members
INSERT IGNORE INTO team_members (trip_id, rider_id) VALUES 
('trans-alpine', 'rider-marc'),
('trans-alpine', 'rider-sara'),
('trans-alpine', 'rider-elias'),
('trans-alpine', 'rider-jaxson'),
('coastal-highway', 'rider-marc'),
('coastal-highway', 'rider-sara'),
('desert-expedition', 'rider-elias'),
('mountain-loop', 'rider-alex');

-- Seed Pit Stops
INSERT IGNORE INTO pit_stops (id, trip_id, name, location, rating, review) VALUES 
('stop-1', 'trans-alpine', 'Brenner Pass Lodge', 'Austria', '4.8', 'Excellent mountain views and authentic Alpine cuisine'),
('stop-2', 'coastal-highway', 'Coastal Bay Cafe', 'Portugal', '4.5', 'Perfect stop for fresh seafood with ocean views'),
('stop-3', 'desert-expedition', 'Desert Oasis Resort', 'Morocco', '4.7', 'Great hospitality and authentic desert experience');

-- Seed Telemetry
INSERT IGNORE INTO telemetry (trip_id, rider_id, speed, elevation, temperature, signal_strength, sync_latency) VALUES 
('coastal-highway', 'rider-marc', '98 km/h', '2,148 m', '14 °C', '98%', '12ms'),
('coastal-highway', 'rider-sara', '94 km/h', '2,145 m', '14 °C', '96%', '15ms'),
('coastal-highway', 'rider-elias', '85 km/h', '2,140 m', '14 °C', '92%', '18ms');

-- Seed Expenses
INSERT IGNORE INTO expenses (id, trip_id, amount, category, description, created_by) VALUES 
('exp-1', 'trans-alpine', '150.00', 'Fuel', 'Premium fuel fill-up', 'rider-marc'),
('exp-2', 'trans-alpine', '85.50', 'Accommodation', 'Mountain lodge', 'rider-sara'),
('exp-3', 'coastal-highway', '45.00', 'Food', 'Team lunch', 'rider-marc');

import { runQuery, initializeDatabase } from './database.js';

async function seedDatabase() {
  try {
    await initializeDatabase();
    console.log('🌱 Seeding RiderHub database...\n');

    // Seed Trips
    const trips = [
      {
        id: 'trans-alpine',
        name: 'Trans-Alpine Crossing',
        distance: '1,240 KM',
        riders: '8 RIDERS',
        altitude: '2.8K M',
        days: '04',
        hours: '12',
        mins: '45',
        status: 'Pre-Flight',
        map_link: 'https://maps.google.com/maps?q=Stelvio%20Pass&t=&z=12&ie=UTF8&iwloc=&output=embed',
        date: '2026-06-20',
        time: '09:00',
        stay: 'Grand Hotel Stelvio',
        budget: 50000
      },
      {
        id: 'coastal-highway',
        name: 'Coastal Highway Rush',
        distance: '856 KM',
        riders: '5 RIDERS',
        altitude: '450 M',
        days: '02',
        hours: '08',
        mins: '30',
        status: 'Active',
        map_link: 'https://maps.google.com/maps?q=Amalfi%20Coast&t=&z=12&ie=UTF8&iwloc=&output=embed',
        date: '2026-06-16',
        time: '08:30',
        stay: 'Amalfi Coast Villa',
        budget: 45000
      },
      {
        id: 'desert-expedition',
        name: 'Desert Expedition',
        distance: '2,100 KM',
        riders: '12 RIDERS',
        altitude: '1.2K M',
        days: '07',
        hours: '18',
        mins: '15',
        status: 'Scheduled',
        map_link: 'https://maps.google.com/maps?q=Sahara%20Desert&t=&z=12&ie=UTF8&iwloc=&output=embed',
        date: '2026-06-25',
        time: '06:00',
        stay: 'Sahara Camp Oasis',
        budget: 120000
      },
      {
        id: 'mountain-loop',
        name: 'Mountain Loop Adventure',
        distance: '650 KM',
        riders: '4 RIDERS',
        altitude: '3.1K M',
        days: '03',
        hours: '14',
        mins: '20',
        status: 'Pre-Flight',
        map_link: 'https://maps.google.com/maps?q=Dolomites&t=&z=12&ie=UTF8&iwloc=&output=embed',
        date: '2026-06-15',
        time: '10:00',
        stay: 'Rifugio Lagazuoi',
        budget: 35000
      }
    ];

    for (const trip of trips) {
      await runQuery(
        `INSERT OR IGNORE INTO trips (id, name, distance, riders, altitude, days, hours, mins, status, map_link, date, time, stay, budget) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [trip.id, trip.name, trip.distance, trip.riders, trip.altitude, trip.days, trip.hours, trip.mins, trip.status, trip.map_link, trip.date, trip.time, trip.stay, trip.budget]
      );
    }
    console.log('✅ Trips seeded:', trips.length);

    // Seed Riders
    const riders = [
      {
        id: 'rider-marc',
        name: 'Marcus Vane',
        tier: 'EXPERT',
        speed: '98 km/h',
        status: 'Active',
        profile_pic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWg3XvqYqvEdOd1TV6TfudO3O3Sa7ZeaWwK3nPDk3SUUfYFKvVtEbj8ZeGPTpapwdF9MrKLYvNjq5sGigv5tH20DiNiiW3DBA06Kd81TP8fBlsm4USMuzbkSLFNoigUBC5ihOuoSbbzIDVpiQCwE1U00Y_YxIEZBVyBbfLCWS6Z1ISvCoB9t7R2VcpW_u-LfeFcc71pedcAn58I9kq0BLcHRRzBj8e7H3dKluKcMpZoU4uAKzLpgldrgyATmTyyFrADptSvX1l5_QN',
        phone: '+1 (555) 019-9988',
        location: 'Milan, Italy',
        aboutme: 'Alpine Explorer. Experienced tour leader.'
      },
      {
        id: 'rider-sara',
        name: 'SARA',
        tier: 'ADVANCED',
        speed: '94 km/h',
        status: 'Active',
        profile_pic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-1qdWJZnNO1eDt-QV1mtIGOShauClxrplMlO6dPEz5w3Qb-Od8EXZnMWu-Oltv_Fkeoz-i0DS75BNcE9kMlVA5wn3oKoccthbsn6dLj1H3500VO-jlTz1Qe4cnJevz8zrthRRmEtNakvxkyiE2FpBbQm2ozkAmEM1mA_n4VlVNZ6HubzL7JAhr25-PPUTADDUzflpXP8-mKhDU9plisdm50EDZie0JUCofOIO1wVvESUqWRZWxzqIZjaWhyYr3CRC0zAAZGHGjZ7E',
        phone: '+1 (555) 019-7755',
        location: 'Lisbon, Portugal',
        aboutme: 'Track day enthusiast. Speed is secondary, precision is everything.'
      },
      {
        id: 'rider-elias',
        name: 'ELIAS',
        tier: 'INTERMEDIATE',
        speed: '85 km/h',
        status: 'Active',
        profile_pic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjvvUvC5Jpoid5bngTBF5PIaGZinlYBMrkeWn8zibGcVLST8tN64tiWFh9J6n63DWAIdG_CJ4yGfXo-NYGK4wn8xbGCvzm77QbH4toOGdmODmxALFUIV1mgCOnd53ctKxMoCzsgwIQ6uLWzndfl9DnH9XbrYhtffKxToEM82TaCmG7LncGEcPvRKA5hQ9sKiDaOdBdktTDf7IFOF6SBYwHR-iW7Y3NEfpOmp-mlx7Zh6Q4ml5ia8BP4tPbh5tDQDHKWwRsIcvHhhzF',
        phone: '+1 (555) 019-4433',
        location: 'Munich, Germany',
        aboutme: 'Scenic route lover. Always searching for the next quiet pass.'
      },
      {
        id: 'rider-alex',
        name: 'Alex Thorne',
        tier: 'ADVANCED',
        speed: '96 km/h',
        status: 'Offline',
        profile_pic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwh44AHdQ-w4QYvxW0YAklSFL0gEzfbR_dz7SN8MYoUg-KAlPYqMFKJeFYkVgP073ZZi081WJz2k4d6ThCfSQsaa11Id4AToVOzNab7THlSr8JbULb4lK1QIe81ef1d3w073a7g7IwfdpLqyFcBiLGscLKvSISP3ZtL0HoZBMTGdE_xfuNHlv1ORpF2i6eIVm06f7phCSiRXmHqNkNmOAYNh6LNx9PWLxCnGOUUyiLLRxTH8UAEUsTUSuEgKjL9fLm9pSha3ApJAu6',
        phone: '+1 (555) 019-2834',
        location: 'Stelvio Pass, Italy',
        aboutme: 'Adventure rider seeking high-altitude passes and challenging off-road tracks. Always tracking precision metrics.',
        emergency_contact_name: 'Elena Thorne',
        emergency_contact_phone: '+1 (555) 019-3344'
      },
      {
        id: 'rider-jaxson',
        name: 'Jaxson Thorne',
        tier: 'MEMBER',
        speed: '92 km/h',
        status: 'Active',
        profile_pic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzE8K_M7a6a6MekLZzc-FD0c1Cd2BDLqvzqV4NQ4gFoQa7Xe5SHA7vda6o7Fzm-19-6-2t6kcDhLK4A_l25tzXDYvw0mQhq0PlBHwgMgqYCbl31diQN3eOnRxwUbWgd_MwfpDmdraes5DSOY70z6lLbQfyuGVhbxu1mGdoAbsl2qCoVgByQRmNKnd0K4gqK1UTyP4UWmBS-6rXSKrGABatvpa3kb-BWUqTjY4uOR9RCsJVbQU9qT7gCn8cTSUN2Y8Fsp6bz19oxi9j',
        phone: '+1 (555) 019-1122',
        location: 'Geneva, Switzerland',
        aboutme: 'Adventure rider. Specializing in gravel trails and endurance runs.'
      },
      {
        id: 'rider-elena',
        name: 'Elena Rossi',
        tier: 'PROSPECT',
        speed: '90 km/h',
        status: 'Active',
        profile_pic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRqQymdT5XlfCWa033spiJeE5If5vcPWo_05JrWtI03cVexlrjDD6hxr4vgopfxZ-1sbr6bM7VMFed_cNhasm1ErVtzD5_h5LXvEYxHcLnmQa2paGR39dds3nW0-tiNdvbnucP8H6PboZzuHmGHd2l5GMwwJ2OClh0LyCjM59VPruQlRx4lgV19T-GhSpJMl09srT1-6QH_BfkVZizu5bBwPQQEuF1MaZoEw3u-SFe59w8T1_pJ3ECEyHnznVzer-xGy-N8fOMB1EP',
        phone: '+1 (555) 019-3344',
        location: 'Turin, Italy',
        aboutme: 'Passionate explorer. Love seeking mountain roads and challenging environments.'
      }
    ];

    for (const rider of riders) {
      await runQuery(
        `INSERT OR IGNORE INTO riders (id, name, tier, speed, status, profile_pic, phone, location, aboutme, emergency_contact_name, emergency_contact_phone) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [rider.id, rider.name, rider.tier, rider.speed, rider.status, rider.profile_pic, rider.phone, rider.location, rider.aboutme, rider.emergency_contact_name || '', rider.emergency_contact_phone || '']
      );
    }
    console.log('✅ Riders seeded:', riders.length);

    // Seed Bikes
    const bikes = [
      {
        id: 'bike-s1000',
        name: 'The S1000 Carbon',
        cc: '999cc',
        package: 'M-PKG',
        mode: 'PRO MODE',
        owner_id: 'rider-marc',
        brand: 'BMW',
        model: 'S1000 RR Carbon',
        year: 2023,
        photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP12IF-QHZ5iTKjMO2Z8oUa5Kx6RZFiAdXPzoUlsK0sz5MqY1VOq26vI-YIH5HM-6v2OuTMQDTS_shJUF8BO3G6zw_o4Wvy4sdFPj-Uzs1zntuSe6GcGQ2RWYr_FyJ2Rk_91MmwpQIDU6aj_pLDacZEpFU5WEbsgYIYyN2b_Ky7UkD05MJ1S2GFWCMLnLe30YDxmQOdhIOjJQySlbkK_b1zR7laq5IocdD2J6d5-pHhj1582SUFcie5KpBaITNJTdUNlg_dPZDfzua',
        is_primary: 1
      },
      {
        id: 'bike-panigale',
        name: 'Panigale V4',
        cc: '1103cc',
        package: 'RACE',
        mode: 'TRACK MODE',
        owner_id: 'rider-sara',
        brand: 'Ducati',
        model: 'Panigale V4 S',
        year: 2024,
        photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXUUwu0XynfW1KvxXtzQHWKVp_EnJQuZkxVAYuOUwcLs0IG9W64tP7xsiCkNNqlujn-nkig8a-kYBFhtmo_m0p4XdNspgyFnDcMBw8uRynFppKc0TmqbRoHsXMQHAo1qYXmrREf5J05YorVBhtiHIlqCMnW-QMLuBWuhQvBCmagCCAMgAHKNPvtA-j1H_jOq-2_RasBMEndaow09g7oPbzN-obeSdmk8D6mrgSnyVdLfd0l7YM66cJf-BLpD9Ns1tuDsINy7s9VgnH',
        is_primary: 1
      },
      {
        id: 'bike-cbr',
        name: 'CBR1000RR',
        cc: '999cc',
        package: 'STREET',
        mode: 'SPORT MODE',
        owner_id: 'rider-elias',
        brand: 'Honda',
        model: 'CBR1000RR-R Fireblade',
        year: 2022,
        photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP12IF-QHZ5iTKjMO2Z8oUa5Kx6RZFiAdXPzoUlsK0sz5MqY1VOq26vI-YIH5HM-6v2OuTMQDTS_shJUF8BO3G6zw_o4Wvy4sdFPj-Uzs1zntuSe6GcGQ2RWYr_FyJ2Rk_91MmwpQIDU6aj_pLDacZEpFU5WEbsgYIYyN2b_Ky7UkD05MJ1S2GFWCMLnLe30YDxmQOdhIOjJQySlbkK_b1zR7laq5IocdD2J6d5-pHhj1582SUFcie5KpBaITNJTdUNlg_dPZDfzua',
        is_primary: 1
      },
      {
        id: 'bike-diavel',
        name: 'Ducati Diavel V4 Carbon',
        cc: '1158cc',
        package: 'CARBON-ED',
        mode: 'TOURING',
        owner_id: 'rider-alex',
        brand: 'Ducati',
        model: 'Diavel V4',
        year: 2023,
        photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXUUwu0XynfW1KvxXtzQHWKVp_EnJQuZkxVAYuOUwcLs0IG9W64tP7xsiCkNNqlujn-nkig8a-kYBFhtmo_m0p4XdNspgyFnDcMBw8uRynFppKc0TmqbRoHsXMQHAo1qYXmrREf5J05YorVBhtiHIlqCMnW-QMLuBWuhQvBCmagCCAMgAHKNPvtA-j1H_jOq-2_RasBMEndaow09g7oPbzN-obeSdmk8D6mrgSnyVdLfd0l7YM66cJf-BLpD9Ns1tuDsINy7s9VgnH',
        is_primary: 1
      },
      {
        id: 'bike-gsxr',
        name: 'GSX-R1000',
        cc: '999cc',
        package: 'RACE',
        mode: 'PRO MODE',
        owner_id: 'rider-alex',
        brand: 'Suzuki',
        model: 'GSX-R1000',
        year: 2022,
        photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP12IF-QHZ5iTKjMO2Z8oUa5Kx6RZFiAdXPzoUlsK0sz5MqY1VOq26vI-YIH5HM-6v2OuTMQDTS_shJUF8BO3G6zw_o4Wvy4sdFPj-Uzs1zntuSe6GcGQ2RWYr_FyJ2Rk_91MmwpQIDU6aj_pLDacZEpFU5WEbsgYIYyN2b_Ky7UkD05MJ1S2GFWCMLnLe30YDxmQOdhIOjJQySlbkK_b1zR7laq5IocdD2J6d5-pHhj1582SUFcie5KpBaITNJTdUNlg_dPZDfzua',
        is_primary: 0
      },
      {
        id: 'bike-jaxson',
        name: 'BMW R1250GS',
        cc: '1254cc',
        package: 'TOURING',
        mode: 'SPORT MODE',
        owner_id: 'rider-jaxson',
        brand: 'BMW',
        model: 'R1250GS',
        year: 2023,
        photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzE8K_M7a6a6MekLZzc-FD0c1Cd2BDLqvzqV4NQ4gFoQa7Xe5SHA7vda6o7Fzm-19-6-2t6kcDhLK4A_l25tzXDYvw0mQhq0PlBHwgMgqYCbl31diQN3eOnRxwUbWgd_MwfpDmdraes5DSOY70z6lLbQfyuGVhbxu1mGdoAbsl2qCoVgByQRmNKnd0K4gqK1UTyP4UWmBS-6rXSKrGABatvpa3kb-BWUqTjY4uOR9RCsJVbQU9qT7gCn8cTSUN2Y8Fsp6bz19oxi9j',
        is_primary: 1
      },
      {
        id: 'bike-elena',
        name: 'BMW R1250GS',
        cc: '1254cc',
        package: 'TOURING',
        mode: 'RAIN MODE',
        owner_id: 'rider-elena',
        brand: 'BMW',
        model: 'R1250GS',
        year: 2022,
        photo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXUUwu0XynfW1KvxXtzQHWKVp_EnJQuZkxVAYuOUwcLs0IG9W64tP7xsiCkNNqlujn-nkig8a-kYBFhtmo_m0p4XdNspgyFnDcMBw8uRynFppKc0TmqbRoHsXMQHAo1qYXmrREf5J05YorVBhtiHIlqCMnW-QMLuBWuhQvBCmagCCAMgAHKNPvtA-j1H_jOq-2_RasBMEndaow09g7oPbzN-obeSdmk8D6mrgSnyVdLfd0l7YM66cJf-BLpD9Ns1tuDsINy7s9VgnH',
        is_primary: 1
      }
    ];

    for (const bike of bikes) {
      await runQuery(
        `INSERT OR IGNORE INTO bikes (id, name, cc, package, mode, owner_id, brand, model, year, photo, is_primary) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [bike.id, bike.name, bike.cc, bike.package, bike.mode, bike.owner_id, bike.brand, bike.model, bike.year, bike.photo, bike.is_primary]
      );
    }
    console.log('✅ Bikes seeded:', bikes.length);

    // Seed Team Members (link riders to trips)
    const teamMembers = [
      { trip_id: 'trans-alpine', rider_id: 'rider-marc' },
      { trip_id: 'trans-alpine', rider_id: 'rider-sara' },
      { trip_id: 'trans-alpine', rider_id: 'rider-elias' },
      { trip_id: 'trans-alpine', rider_id: 'rider-jaxson' },
      { trip_id: 'coastal-highway', rider_id: 'rider-marc' },
      { trip_id: 'coastal-highway', rider_id: 'rider-sara' },
      { trip_id: 'desert-expedition', rider_id: 'rider-elias' },
      { trip_id: 'mountain-loop', rider_id: 'rider-alex' }
    ];

    for (const member of teamMembers) {
      await runQuery(
        `INSERT OR IGNORE INTO team_members (trip_id, rider_id) VALUES (?, ?)`,
        [member.trip_id, member.rider_id]
      );
    }
    console.log('✅ Team members linked:', teamMembers.length);

    // Seed Pit Stops
    const pitStops = [
      {
        id: 'stop-1',
        trip_id: 'trans-alpine',
        name: 'Brenner Pass Lodge',
        location: 'Austria',
        rating: '4.8',
        review: 'Excellent mountain views and authentic Alpine cuisine'
      },
      {
        id: 'stop-2',
        trip_id: 'coastal-highway',
        name: 'Coastal Bay Cafe',
        location: 'Portugal',
        rating: '4.5',
        review: 'Perfect stop for fresh seafood with ocean views'
      },
      {
        id: 'stop-3',
        trip_id: 'desert-expedition',
        name: 'Desert Oasis Resort',
        location: 'Morocco',
        rating: '4.7',
        review: 'Great hospitality and authentic desert experience'
      }
    ];

    for (const stop of pitStops) {
      await runQuery(
        `INSERT OR IGNORE INTO pit_stops (id, trip_id, name, location, rating, review) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [stop.id, stop.trip_id, stop.name, stop.location, stop.rating, stop.review]
      );
    }
    console.log('✅ Pit stops seeded:', pitStops.length);

    // Seed Telemetry Data
    const telemetryData = [
      { trip_id: 'coastal-highway', rider_id: 'rider-marc', speed: '98 km/h', elevation: '2,148 m', temperature: '14 °C', signal_strength: '98%', sync_latency: '12ms' },
      { trip_id: 'coastal-highway', rider_id: 'rider-sara', speed: '94 km/h', elevation: '2,145 m', temperature: '14 °C', signal_strength: '96%', sync_latency: '15ms' },
      { trip_id: 'coastal-highway', rider_id: 'rider-elias', speed: '85 km/h', elevation: '2,140 m', temperature: '14 °C', signal_strength: '92%', sync_latency: '18ms' }
    ];

    for (const data of telemetryData) {
      await runQuery(
        `INSERT INTO telemetry (trip_id, rider_id, speed, elevation, temperature, signal_strength, sync_latency) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [data.trip_id, data.rider_id, data.speed, data.elevation, data.temperature, data.signal_strength, data.sync_latency]
      );
    }
    console.log('✅ Telemetry data seeded:', telemetryData.length);

    // Seed Expenses
    const expenses = [
      { id: 'exp-1', trip_id: 'trans-alpine', amount: '150.00', category: 'Fuel', description: 'Premium fuel fill-up', created_by: 'rider-marc' },
      { id: 'exp-2', trip_id: 'trans-alpine', amount: '85.50', category: 'Accommodation', description: 'Mountain lodge', created_by: 'rider-sara' },
      { id: 'exp-3', trip_id: 'coastal-highway', amount: '45.00', category: 'Food', description: 'Team lunch', created_by: 'rider-marc' }
    ];

    for (const expense of expenses) {
      await runQuery(
        `INSERT OR IGNORE INTO expenses (id, trip_id, amount, category, description, created_by) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [expense.id, expense.trip_id, expense.amount, expense.category, expense.description, expense.created_by]
      );
    }
    console.log('✅ Expenses seeded:', expenses.length);

    console.log('\n✨ Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
}

seedDatabase();

/**
 * RiderHub API Client
 * Frontend integration for accessing SQLite database via Express API
 * 
 * Usage:
 * import { ApiClient } from './api-client.js';
 * const trips = await ApiClient.trips.getAll();
 */

const API_BASE = 'http://localhost:3000/api';

export const ApiClient = {
  // ==================== TRIPS ====================
  trips: {
    getAll: async () => {
      const response = await fetch(`${API_BASE}/trips`);
      return response.json();
    },
    getById: async (id) => {
      const response = await fetch(`${API_BASE}/trips/${id}`);
      return response.json();
    },
    create: async (trip) => {
      const response = await fetch(`${API_BASE}/trips`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trip)
      });
      return response.json();
    },
    update: async (id, trip) => {
      const response = await fetch(`${API_BASE}/trips/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trip)
      });
      return response.json();
    },
    delete: async (id) => {
      const response = await fetch(`${API_BASE}/trips/${id}`, {
        method: 'DELETE'
      });
      return response.json();
    }
  },

  // ==================== RIDERS ====================
  riders: {
    getAll: async () => {
      const response = await fetch(`${API_BASE}/riders`);
      return response.json();
    },
    getById: async (id) => {
      const response = await fetch(`${API_BASE}/riders/${id}`);
      return response.json();
    },
    create: async (rider) => {
      const response = await fetch(`${API_BASE}/riders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rider)
      });
      return response.json();
    },
    update: async (id, rider) => {
      const response = await fetch(`${API_BASE}/riders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rider)
      });
      return response.json();
    }
  },

  // ==================== BIKES ====================
  bikes: {
    getAll: async () => {
      const response = await fetch(`${API_BASE}/bikes`);
      return response.json();
    },
    getByOwner: async (ownerId) => {
      const response = await fetch(`${API_BASE}/bikes/owner/${ownerId}`);
      return response.json();
    },
    create: async (bike) => {
      const response = await fetch(`${API_BASE}/bikes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bike)
      });
      return response.json();
    },
    setPrimary: async (id) => {
      const response = await fetch(`${API_BASE}/bikes/${id}/primary`, {
        method: 'PUT'
      });
      return response.json();
    },
    delete: async (id) => {
      const response = await fetch(`${API_BASE}/bikes/${id}`, {
        method: 'DELETE'
      });
      return response.json();
    },
    getServiceLogs: async (bikeId) => {
      const response = await fetch(`${API_BASE}/bikes/${bikeId}/service-logs`);
      return response.json();
    },
    addServiceLog: async (bikeId, log) => {
      const response = await fetch(`${API_BASE}/bikes/${bikeId}/service-logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log)
      });
      return response.json();
    },
    updateServiceLog: async (bikeId, logId, log) => {
      const response = await fetch(`${API_BASE}/bikes/${bikeId}/service-logs/${logId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(log)
      });
      return response.json();
    },
    deleteServiceLog: async (bikeId, logId) => {
      const response = await fetch(`${API_BASE}/bikes/${bikeId}/service-logs/${logId}`, {
        method: 'DELETE'
      });
      return response.json();
    },
    updateOdometer: async (bikeId, odometer) => {
      const response = await fetch(`${API_BASE}/bikes/${bikeId}/odometer`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ odometer })
      });
      return response.json();
    },
    updateMode: async (bikeId, mode) => {
      const response = await fetch(`${API_BASE}/bikes/${bikeId}/mode`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode })
      });
      return response.json();
    }
  },

  // ==================== TELEMETRY ====================
  telemetry: {
    getByTrip: async (tripId) => {
      const response = await fetch(`${API_BASE}/telemetry/${tripId}`);
      return response.json();
    },
    record: async (data) => {
      const response = await fetch(`${API_BASE}/telemetry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return response.json();
    }
  },

  // ==================== TEAM ====================
  team: {
    getByTrip: async (tripId) => {
      const response = await fetch(`${API_BASE}/team/${tripId}`);
      return response.json();
    },
    addMember: async (tripId, riderId) => {
      const response = await fetch(`${API_BASE}/team`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trip_id: tripId, rider_id: riderId })
      });
      return response.json();
    },
    removeMember: async (tripId, riderId) => {
      const response = await fetch(`${API_BASE}/team/${tripId}/${riderId}`, {
        method: 'DELETE'
      });
      return response.json();
    }
  },

  // ==================== EXPENSES ====================
  expenses: {
    getByTrip: async (tripId) => {
      const response = await fetch(`${API_BASE}/expenses/${tripId}`);
      return response.json();
    },
    add: async (expense) => {
      const response = await fetch(`${API_BASE}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense)
      });
      return response.json();
    },
    delete: async (id) => {
      const response = await fetch(`${API_BASE}/expenses/${id}`, {
        method: 'DELETE'
      });
      return response.json();
    }
  },

  // ==================== BUDGET ====================
  budget: {
    get: async (tripId) => {
      const response = await fetch(`${API_BASE}/budget/${tripId}`);
      return response.json();
    },
    save: async (tripId, totalBudget) => {
      const response = await fetch(`${API_BASE}/budget`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trip_id: tripId, total_budget: totalBudget })
      });
      return response.json();
    }
  },

  // ==================== PIT STOPS ====================
  pitStops: {
    getByTrip: async (tripId) => {
      const response = await fetch(`${API_BASE}/pit-stops/${tripId}`);
      return response.json();
    },
    add: async (stop) => {
      const response = await fetch(`${API_BASE}/pit-stops`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stop)
      });
      return response.json();
    }
  },

  // ==================== DOCUMENTS ====================
  documents: {
    getByRider: async (riderId) => {
      const response = await fetch(`${API_BASE}/documents/rider/${riderId}`);
      return response.json();
    },
    create: async (doc) => {
      const response = await fetch(`${API_BASE}/documents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(doc)
      });
      return response.json();
    },
    delete: async (id) => {
      const response = await fetch(`${API_BASE}/documents/${id}`, {
        method: 'DELETE'
      });
      return response.json();
    }
  },

  // ==================== HEALTH ====================
  health: async () => {
    const response = await fetch(`${API_BASE}/health`);
    return response.json();
  }
};

// Example Usage in Components
export async function loadTripsFromDatabase() {
  try {
    const trips = await ApiClient.trips.getAll();
    console.log('✅ Trips loaded from database:', trips);
    return trips;
  } catch (error) {
    console.error('❌ Error loading trips:', error);
    return [];
  }
}

export async function loadRidersFromDatabase() {
  try {
    const riders = await ApiClient.riders.getAll();
    console.log('✅ Riders loaded from database:', riders);
    return riders;
  } catch (error) {
    console.error('❌ Error loading riders:', error);
    return [];
  }
}

export async function updateRiderProfile(riderId, profileData) {
  try {
    const result = await ApiClient.riders.update(riderId, profileData);
    console.log('✅ Rider profile updated:', result);
    return result;
  } catch (error) {
    console.error('❌ Error updating rider:', error);
    return null;
  }
}

export async function recordTelemetryData(tripId, riderId, telemetryData) {
  try {
    const result = await ApiClient.telemetry.record({
      trip_id: tripId,
      rider_id: riderId,
      ...telemetryData
    });
    console.log('✅ Telemetry recorded:', result);
    return result;
  } catch (error) {
    console.error('❌ Error recording telemetry:', error);
    return null;
  }
}

export async function addExpenseToTrip(tripId, riderId, expenseData) {
  try {
    const result = await ApiClient.expenses.add({
      trip_id: tripId,
      created_by: riderId,
      ...expenseData
    });
    console.log('✅ Expense added:', result);
    return result;
  } catch (error) {
    console.error('❌ Error adding expense:', error);
    return null;
  }
}

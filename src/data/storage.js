// LocalStorage management for 911 AutoCare
import {
  INITIAL_VEHICLES,
  INITIAL_MAINTENANCE_ITEMS,
  INITIAL_DOCUMENTS,
  INITIAL_EXPENSES
} from './mockData';

const KEYS = {
  VEHICLES: '911_autocare_vehicles',
  ACTIVE_CAR_ID: '911_autocare_active_car_id',
  MAINTENANCE: '911_autocare_maintenance',
  DOCUMENTS: '911_autocare_documents',
  EXPENSES: '911_autocare_expenses',
  CABIN_SETTINGS: '911_autocare_cabin_settings'
};

const safeGet = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage:`, e);
    return fallback;
  }
};

const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error writing ${key} to localStorage:`, e);
  }
};

export const Storage = {
  // Vehicles
  getVehicles: () => {
    const stored = safeGet(KEYS.VEHICLES, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      safeSet(KEYS.VEHICLES, INITIAL_VEHICLES);
      return INITIAL_VEHICLES;
    }
    return stored;
  },

  saveVehicles: (vehicles) => {
    safeSet(KEYS.VEHICLES, vehicles);
  },

  addVehicle: (vehicle) => {
    const vehicles = Storage.getVehicles();
    const newVehicles = [vehicle, ...vehicles];
    Storage.saveVehicles(newVehicles);
    return newVehicles;
  },

  updateVehicle: (id, updates) => {
    const vehicles = Storage.getVehicles();
    const newVehicles = vehicles.map(v => v.id === id ? { ...v, ...updates } : v);
    Storage.saveVehicles(newVehicles);
    return newVehicles;
  },

  deleteVehicle: (id) => {
    const vehicles = Storage.getVehicles();
    const newVehicles = vehicles.filter(v => v.id !== id);
    Storage.saveVehicles(newVehicles);
    return newVehicles;
  },

  // Active Car
  getActiveCarId: () => {
    const stored = localStorage.getItem(KEYS.ACTIVE_CAR_ID);
    if (stored) return stored;
    const vehicles = Storage.getVehicles();
    const defaultId = vehicles[0]?.id || "veh-911-gt3";
    localStorage.setItem(KEYS.ACTIVE_CAR_ID, defaultId);
    return defaultId;
  },

  setActiveCarId: (id) => {
    localStorage.setItem(KEYS.ACTIVE_CAR_ID, id);
  },

  // Maintenance
  getMaintenance: () => {
    const stored = safeGet(KEYS.MAINTENANCE, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      safeSet(KEYS.MAINTENANCE, INITIAL_MAINTENANCE_ITEMS);
      return INITIAL_MAINTENANCE_ITEMS;
    }
    return stored;
  },

  saveMaintenance: (items) => {
    safeSet(KEYS.MAINTENANCE, items);
  },

  addMaintenance: (item) => {
    const items = Storage.getMaintenance();
    const newItems = [item, ...items];
    Storage.saveMaintenance(newItems);
    return newItems;
  },

  updateMaintenance: (id, updates) => {
    const items = Storage.getMaintenance();
    const newItems = items.map(m => m.id === id ? { ...m, ...updates } : m);
    Storage.saveMaintenance(newItems);
    return newItems;
  },

  deleteMaintenance: (id) => {
    const items = Storage.getMaintenance();
    const newItems = items.filter(m => m.id !== id);
    Storage.saveMaintenance(newItems);
    return newItems;
  },

  // Documents
  getDocuments: () => {
    const stored = safeGet(KEYS.DOCUMENTS, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      safeSet(KEYS.DOCUMENTS, INITIAL_DOCUMENTS);
      return INITIAL_DOCUMENTS;
    }
    return stored;
  },

  saveDocuments: (docs) => {
    safeSet(KEYS.DOCUMENTS, docs);
  },

  addDocument: (doc) => {
    const docs = Storage.getDocuments();
    const newDocs = [doc, ...docs];
    Storage.saveDocuments(newDocs);
    return newDocs;
  },

  deleteDocument: (id) => {
    const docs = Storage.getDocuments();
    const newDocs = docs.filter(d => d.id !== id);
    Storage.saveDocuments(newDocs);
    return newDocs;
  },

  // Expenses
  getExpenses: () => {
    const stored = safeGet(KEYS.EXPENSES, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      safeSet(KEYS.EXPENSES, INITIAL_EXPENSES);
      return INITIAL_EXPENSES;
    }
    return stored;
  },

  saveExpenses: (expenses) => {
    safeSet(KEYS.EXPENSES, expenses);
  },

  addExpense: (expense) => {
    const expenses = Storage.getExpenses();
    const newExpenses = [expense, ...expenses];
    Storage.saveExpenses(newExpenses);
    return newExpenses;
  },

  deleteExpense: (id) => {
    const expenses = Storage.getExpenses();
    const newExpenses = expenses.filter(e => e.id !== id);
    Storage.saveExpenses(newExpenses);
    return newExpenses;
  },

  // Cabin Settings
  getCabinSettings: () => {
    return safeGet(KEYS.CABIN_SETTINGS, {
      climateTemp: 24,
      seatAngle: 35,
      backlightColor: '#C7F36B',
      driveMode: 'SPORT',
      radarActive: true,
      audioPlaying: true,
      currentTrack: {
        title: "Drip Harder · Track 04",
        artist: "Lil Baby Feat. Gunna",
        duration: "3:42",
        progress: 85
      }
    });
  },

  saveCabinSettings: (settings) => {
    safeSet(KEYS.CABIN_SETTINGS, settings);
  },

  // Reset all
  resetAll: () => {
    localStorage.removeItem(KEYS.VEHICLES);
    localStorage.removeItem(KEYS.ACTIVE_CAR_ID);
    localStorage.removeItem(KEYS.MAINTENANCE);
    localStorage.removeItem(KEYS.DOCUMENTS);
    localStorage.removeItem(KEYS.EXPENSES);
    localStorage.removeItem(KEYS.CABIN_SETTINGS);
  }
};

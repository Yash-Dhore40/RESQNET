// data.js - Shared data repository for RESQNET

const RESQNET_DATA = {
  hospitals: [
    { id: "H1", name: "City General Hospital", lat: 30, lng: 50, capacity: 150, currentPatients: 120 },
    { id: "H2", name: "Mercy Central", lat: 70, lng: 20, capacity: 200, currentPatients: 190 },
    { id: "H3", name: "Eastside Medical", lat: 20, lng: 80, capacity: 100, currentPatients: 40 },
    { id: "H4", name: "Northpoint Clinic", lat: 80, lng: 80, capacity: 50, currentPatients: 10 },
    { id: "H5", name: "Riverside Care", lat: 50, lng: 50, capacity: 300, currentPatients: 290 }
  ],

  reliefCamps: [
    { id: "C1", name: "Camp Alpha (School)", lat: 10, lng: 10, population: 400, priority: 1 },
    { id: "C2", name: "Camp Beta (Stadium)", lat: 90, lng: 10, population: 1200, priority: 3 },
    { id: "C3", name: "Camp Gamma (Hall)", lat: 10, lng: 90, population: 250, priority: 2 },
    { id: "C4", name: "Camp Delta (Park)", lat: 90, lng: 90, population: 800, priority: 3 }
  ],

  // Adjacency list representation of the city road network
  // Format: "NodeID": [ { to: "NeighborID", weight: Distance/Cost } ]
  cityGraph: {
    "C1": [{ to: "H1", weight: 5 }, { to: "C2", weight: 12 }, { to: "H3", weight: 15 }],
    "C2": [{ to: "C1", weight: 12 }, { to: "H2", weight: 3 }, { to: "H4", weight: 8 }],
    "C3": [{ to: "H3", weight: 4 }, { to: "H5", weight: 10 }, { to: "C4", weight: 14 }],
    "C4": [{ to: "C3", weight: 14 }, { to: "H4", weight: 6 }, { to: "H5", weight: 9 }],
    "H1": [{ to: "C1", weight: 5 }, { to: "H2", weight: 8 }, { to: "H5", weight: 10 }],
    "H2": [{ to: "C2", weight: 3 }, { to: "H1", weight: 8 }, { to: "H5", weight: 4 }],
    "H3": [{ to: "C1", weight: 15 }, { to: "C3", weight: 4 }, { to: "H5", weight: 7 }],
    "H4": [{ to: "C2", weight: 8 }, { to: "C4", weight: 6 }, { to: "H5", weight: 11 }],
    "H5": [{ to: "H1", weight: 10 }, { to: "H2", weight: 4 }, { to: "H3", weight: 7 }, { to: "H4", weight: 11 }, { to: "C3", weight: 10 }, { to: "C4", weight: 9 }]
  },

  patients: [
    { id: "P001", name: "John Doe", age: 34, bloodType: "O+", symptoms: "fever, cough, shortness of breath", dnaSequence: "ACGTACGTAC" },
    { id: "P002", name: "Jane Smith", age: 28, bloodType: "A-", symptoms: "severe headache, nausea, dizziness", dnaSequence: "TGCAACGT" },
    { id: "P003", name: "Robert Brown", age: 45, bloodType: "B+", symptoms: "fever, body ache, fatigue", dnaSequence: "ACGTTCGTAC" },
    { id: "P004", name: "Emily Davis", age: 12, bloodType: "AB+", symptoms: "cough, sore throat, mild fever", dnaSequence: "ACGGACGTAC" },
    { id: "P005", name: "Michael Wilson", age: 60, bloodType: "O-", symptoms: "chest pain, shortness of breath", dnaSequence: "TGCATGCA" }
  ],

  supplies: [
    { id: "S1", name: "First Aid Kit", weight: 2, value: 50 },  // value/weight = 25
    { id: "S2", name: "Water Bottles", weight: 5, value: 30 },  // value/weight = 6
    { id: "S3", name: "Canned Food", weight: 10, value: 40 },   // value/weight = 4
    { id: "S4", name: "Blankets", weight: 3, value: 20 },       // value/weight = 6.67
    { id: "S5", name: "Antibiotics", weight: 1, value: 80 },    // value/weight = 80
    { id: "S6", name: "Bandages", weight: 1, value: 15 },       // value/weight = 15
    { id: "S7", name: "Portable Oxygen", weight: 8, value: 90 },// value/weight = 11.25
    { id: "S8", name: "Flashlights", weight: 2, value: 10 }     // value/weight = 5
  ],

  operationRequests: [
    { id: "OP1", doctor: "Dr. Sharma", targetSurgery: "Appendectomy", duration: 2, patient: "P001" },
    { id: "OP2", doctor: "Dr. Iyer", targetSurgery: "Bypass", duration: 4, patient: "P005" },
    { id: "OP3", doctor: "Dr. Khan", targetSurgery: "Trauma Care", duration: 3, patient: "P002" },
    { id: "OP4", doctor: "Dr. Sharma", targetSurgery: "Fracture Fix", duration: 1, patient: "P003" },
    { id: "OP5", doctor: "Dr. Gupta", targetSurgery: "Craniotomy", duration: 5, patient: "P004" }
  ]
};

// Export for ES6 module usage, fallback to global for simple script tags
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RESQNET_DATA;
} else {
  window.RESQNET_DATA = RESQNET_DATA;
}

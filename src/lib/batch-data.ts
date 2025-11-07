
export type BatchStatus = "Approved" | "In Transit" | "Active Alert";
export type SealStatus = "INTACT" | "BROKEN";

export interface Batch {
  id: string;
  drugName: string;
  manufacturer: string;
  status: BatchStatus;
  currentCity: string;
  destinationCity: string;
  temperature: number;
  humidity: number;
  sealStatus: SealStatus;
  latitude: number;
  longitude: number;
  timestamp: string;
}

export const batches: Batch[] = [
  {
    id: "BATCH_IND01",
    drugName: "Paracetamol 500 mg",
    manufacturer: "Cipla Ltd (Mumbai)",
    status: "Approved",
    currentCity: "Mumbai",
    destinationCity: "Pune",
    temperature: 26.8,
    humidity: 58,
    sealStatus: "INTACT",
    latitude: 19.076,
    longitude: 72.8777,
    timestamp: "2025-11-05 10:05",
  },
  {
    id: "BATCH_IND02",
    drugName: "Amoxicillin 250 mg",
    manufacturer: "Sun Pharma (Vadodara)",
    status: "In Transit",
    currentCity: "Vadodara",
    destinationCity: "Ahmedabad",
    temperature: 27.5,
    humidity: 62,
    sealStatus: "INTACT",
    latitude: 22.3072,
    longitude: 73.1812,
    timestamp: "2025-11-05 11:20",
  },
  {
    id: "BATCH_IND03",
    drugName: "Ibuprofen 400 mg",
    manufacturer: "Dr. Reddy’s (Hyderabad)",
    status: "Approved",
    currentCity: "Hyderabad",
    destinationCity: "Chennai",
    temperature: 25.9,
    humidity: 61,
    sealStatus: "INTACT",
    latitude: 17.385,
    longitude: 78.4867,
    timestamp: "2025-11-05 09:50",
  },
  {
    id: "BATCH_IND04",
    drugName: "Cough Syrup 100 ml",
    manufacturer: "Zydus Cadila (Ahmedabad)",
    status: "In Transit",
    currentCity: "Ahmedabad",
    destinationCity: "Surat",
    temperature: 30.1,
    humidity: 70,
    sealStatus: "INTACT",
    latitude: 23.0225,
    longitude: 72.5714,
    timestamp: "2025-11-05 12:15",
  },
  {
    id: "BATCH_IND05",
    drugName: "Vitamin D3 Tablets",
    manufacturer: "Torrent Pharma (Gandhinagar)",
    status: "Active Alert",
    currentCity: "Gandhinagar",
    destinationCity: "Jaipur",
    temperature: 34.2,
    humidity: 84,
    sealStatus: "BROKEN",
    latitude: 23.2237,
    longitude: 72.65,
    timestamp: "2025-11-05 13:00",
  },
  {
    id: "BATCH_IND06",
    drugName: "Insulin Vials",
    manufacturer: "Biocon (Bengaluru)",
    status: "Approved",
    currentCity: "Bengaluru",
    destinationCity: "Mysuru",
    temperature: 24.5,
    humidity: 55,
    sealStatus: "INTACT",
    latitude: 12.9716,
    longitude: 77.5946,
    timestamp: "2025-11-05 14:10",
  },
  {
    id: "BATCH_IND07",
    drugName: "Antacid Syrup",
    manufacturer: "Lupin Pharma (Nagpur)",
    status: "In Transit",
    currentCity: "Nagpur",
    destinationCity: "Raipur",
    temperature: 29.3,
    humidity: 66,
    sealStatus: "INTACT",
    latitude: 21.1458,
    longitude: 79.0882,
    timestamp: "2025-11-05 15:25",
  },
  {
    id: "BATCH_IND08",
    drugName: "Zinc 20 mg Tablets",
    manufacturer: "Glenmark (Mumbai)",
    status: "Approved",
    currentCity: "Pune",
    destinationCity: "Nashik",
    temperature: 27.2,
    humidity: 59,
    sealStatus: "INTACT",
    latitude: 18.5204,
    longitude: 73.8567,
    timestamp: "2025-11-05 16:00",
  },
  {
    id: "BATCH_IND09",
    drugName: "Oral Rehydration Salts",
    manufacturer: "Hetero Drugs (Vijayawada)",
    status: "In Transit",
    currentCity: "Vijayawada",
    destinationCity: "Visakhapatnam",
    temperature: 30.8,
    humidity: 74,
    sealStatus: "INTACT",
    latitude: 16.5062,
    longitude: 80.648,
    timestamp: "2025-11-05 16:45",
  },
];

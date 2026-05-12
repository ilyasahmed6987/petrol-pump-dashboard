import { DashboardStats, FuelType, PetrolPump, Tanker, TankerStatus } from '../types';

export const mockPumps: PetrolPump[] = [
  { 
    id: '1', 
    name: 'Main City Station', 
    location: 'Downtown, NY', 
    petrolCapacity: 10000, 
    dieselCapacity: 15000, 
    currentPetrolStock: 2500, 
    currentDieselStock: 8000, 
    managerName: 'John Doe', 
    contactNumber: '123-456-7890' 
  },
  { 
    id: '2', 
    name: 'Highway Express', 
    location: 'Route 66, CA', 
    petrolCapacity: 20000, 
    dieselCapacity: 20000, 
    currentPetrolStock: 12000, 
    currentDieselStock: 5000, 
    managerName: 'Jane Smith', 
    contactNumber: '987-654-3210' 
  },
  { 
    id: '3', 
    name: 'Suburban Fuel', 
    location: 'Oak Street, TX', 
    petrolCapacity: 8000, 
    dieselCapacity: 5000, 
    currentPetrolStock: 1200, 
    currentDieselStock: 2000, 
    managerName: 'Mike Johnson', 
    contactNumber: '555-123-4567' 
  },
];

export const mockTankers: Tanker[] = [
  { id: '1', tankerNumber: 'TN-001', driverName: 'Robert Brown', capacity: 5000, fuelType: FuelType.PETROL, status: TankerStatus.FREE },
  { id: '2', tankerNumber: 'TN-002', driverName: 'Steve Miller', capacity: 8000, fuelType: FuelType.DIESEL, status: TankerStatus.ON_WAY },
  { id: '3', tankerNumber: 'TN-003', driverName: 'Chris Evans', capacity: 5000, fuelType: FuelType.PETROL, status: TankerStatus.FILLING_DEPU },
  { id: '4', tankerNumber: 'TN-004', driverName: 'Matt Damon', capacity: 10000, fuelType: FuelType.DIESEL, status: TankerStatus.FREE },
];


export const mockDashboardStats: DashboardStats = {
  totalPetrolStock: 24500,
  totalDieselStock: 38200,
  totalSales: 1250400,
  pendingRecoveries: 450000,
  activeTankers: 4,
  freeTankers: 2,
  monthlyRevenue: [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 61000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 67000 },
  ],
  salesByFuelType: [
    { type: 'Petrol', value: 40 },
    { type: 'Diesel', value: 60 },
  ],
};

export const mockActivities = [
  { id: 1, type: 'Purchase', title: '5000L Petrol Purchased', time: '2 hours ago', status: 'Completed' },
  { id: 2, type: 'Delivery', title: 'Delivery to Alpha Station', time: '5 hours ago', status: 'In Transit' },
  { id: 3, type: 'Payment', title: 'Client Omega paid $12,000', time: '1 day ago', status: 'Verified' },
  { id: 4, type: 'Stock', title: 'Low Stock Alert: Delta Pump', time: '1 day ago', status: 'Warning' },
];

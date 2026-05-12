export enum FuelType {
  PETROL = 'Petrol',
  DIESEL = 'Diesel',
}

export enum TankerStatus {
  FREE = 'Free',
  FILLING_DEPU = 'Filling Depu',
  ON_WAY = 'On Way',
  DELIVERED = 'Delivered',
}

export enum DeliveryStatus {
  FILLING_DEPU = 'Filling Depu',
  ON_WAY = 'On Way',
  DELIVERED = 'Delivered',
}

export enum UserRole {
  ADMIN = 'Admin',
  MANAGER = 'Manager',
  ACCOUNTANT = 'Accountant',
}

export enum PaymentMethod {
  CASH = 'Cash',
  ONLINE = 'Online Transfer',
  CHEQUE = 'Cheque',
  HYBRID = 'Half Cash Half Online',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface PetrolPump {
  id: string;
  name: string;
  location: string;
  petrolCapacity: number;
  dieselCapacity: number;
  currentPetrolStock: number;
  currentDieselStock: number;
  managerName: string;
  contactNumber: string;
  lowStockThreshold?: number;
}

export interface Tanker {
  id: string;
  tankerNumber: string;
  driverName: string;
  capacity: number;
  fuelType: FuelType;
  status: TankerStatus;
  lastMaintenanceDate?: string;
}

export interface Client {
  id: string;
  name: string;
  companyName: string;
  phoneNumber: string;
  address: string;
  creditLimit: number;
  outstandingAmount: number;
  lastPaymentDate?: string;
}

export interface FuelPurchase {
  id: string;
  fuelType: FuelType;
  quantity: number;
  purchaseRate: number;
  purchaseDate: string;
  supplierName: string;
  transportationCharges: number;
  driverCharges: number;
  otherCharges: number;
  tankerId: string;
  destinationPumpId: string;
  invoiceUrl?: string;
  totalAmount: number;
}

export interface Delivery {
  id: string;
  clientId: string;
  fuelType: FuelType;
  quantity: number;
  date: string;
  rate: number;
  discount: number;
  transportationCharges: number;
  otherCharges: number;
  status: DeliveryStatus;
  tankerId?: string;
  totalAmount: number;
  paymentStatus: 'Paid' | 'Pending' | 'Partial';
}

export interface Payment {
  id: string;
  deliveryId: string;
  paymentDate: string;
  amount: number;
  method: PaymentMethod;
  notes?: string;
}

export interface DashboardStats {
  totalPetrolStock: number;
  totalDieselStock: number;
  totalSales: number;
  pendingRecoveries: number;
  activeTankers: number;
  freeTankers: number;
  monthlyRevenue: { month: string; revenue: number }[];
  salesByFuelType: { type: string; value: number }[];
}

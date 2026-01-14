
export enum EcuDomain {
  ADAS = 'ADAS',
  COCKPIT = 'Cockpit',
  POWERTRAIN = 'Powertrain',
  CONNECTIVITY = 'Connectivity'
}

export enum UpdateStatus {
  IDLE = 'idle',
  UPDATING = 'updating',
  FAILED = 'failed',
  UPDATED = 'updated',
  ROLLBACK = 'rollback'
}

export enum VehicleState {
  PARKED = 'parked',
  DRIVING = 'driving'
}

export interface ECU {
  id: string;
  domain: EcuDomain;
  version: string;
  status: UpdateStatus;
  progress: number;
  lastUpdate?: string;
}

export interface Feature {
  id: string;
  name: string;
  description: string;
  price: number;
  isSubscription: boolean;
  requiredEcus: EcuDomain[];
  isCritical: boolean;
  isPurchased: boolean;
  isActive: boolean;
  category: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  timestamp: Date;
}

export interface VehicleContextType {
  ecus: ECU[];
  features: Feature[];
  vehicleState: VehicleState;
  notifications: Notification[];
  purchaseFeature: (id: string) => void;
  toggleFeature: (id: string) => void;
  triggerFota: (ecuId: string) => Promise<void>;
  setVehicleState: (state: VehicleState) => void;
  addNotification: (message: string, type: Notification['type']) => void;
}

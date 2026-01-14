
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ECU, Feature, VehicleState, EcuDomain, UpdateStatus, Notification, VehicleContextType } from '../types';

const INITIAL_ECUS: ECU[] = [
  { id: 'ecu_1', domain: EcuDomain.ADAS, version: 'v1.2.0', status: UpdateStatus.IDLE, progress: 0 },
  { id: 'ecu_2', domain: EcuDomain.COCKPIT, version: 'v2.0.1', status: UpdateStatus.IDLE, progress: 0 },
  { id: 'ecu_3', domain: EcuDomain.POWERTRAIN, version: 'v0.9.5', status: UpdateStatus.IDLE, progress: 0 },
  { id: 'ecu_4', domain: EcuDomain.CONNECTIVITY, version: 'v3.1.2', status: UpdateStatus.IDLE, progress: 0 },
];

const INITIAL_FEATURES: Feature[] = [
  {
    id: 'feat_1',
    name: 'Desert Traction Control',
    description: 'Advanced powertrain tuning for sandy terrain and loose dunes common in the Sahara.',
    price: 450,
    isSubscription: false,
    requiredEcus: [EcuDomain.POWERTRAIN, EcuDomain.ADAS],
    isCritical: true,
    isPurchased: false,
    isActive: false,
    category: 'Driving'
  },
  {
    id: 'feat_2',
    name: 'Solar-Link Telematics',
    description: 'Optimized real-time connectivity for remote regions with high solar charging efficiency tracking.',
    price: 15,
    isSubscription: true,
    requiredEcus: [EcuDomain.CONNECTIVITY],
    isCritical: false,
    isPurchased: false,
    isActive: false,
    category: 'Connectivity'
  },
  {
    id: 'feat_3',
    name: 'Pan-African AI Assistant',
    description: 'Natural language processing supporting Swahili, Yoruba, Zulu, and Arabic for hands-free control.',
    price: 200,
    isSubscription: false,
    requiredEcus: [EcuDomain.COCKPIT, EcuDomain.CONNECTIVITY],
    isCritical: false,
    isPurchased: true,
    isActive: true,
    category: 'Cockpit'
  },
  {
    id: 'feat_4',
    name: 'Smart Battery Thermal Management',
    description: 'High-heat climate protection algorithms to extend battery life in extreme temperatures.',
    price: 350,
    isSubscription: false,
    requiredEcus: [EcuDomain.POWERTRAIN],
    isCritical: true,
    isPurchased: true,
    isActive: true,
    category: 'Battery'
  }
];

const VehicleContext = createContext<VehicleContextType | undefined>(undefined);

export const VehicleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [ecus, setEcus] = useState<ECU[]>(INITIAL_ECUS);
  const [features, setFeatures] = useState<Feature[]>(INITIAL_FEATURES);
  const [vehicleState, setVehicleState] = useState<VehicleState>(VehicleState.PARKED);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((message: string, type: Notification['type']) => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 5));
  }, []);

  const purchaseFeature = (id: string) => {
    setFeatures(prev => prev.map(f => f.id === id ? { ...f, isPurchased: true } : f));
    addNotification(`Feature purchased successfully!`, 'success');
  };

  const toggleFeature = (id: string) => {
    const feature = features.find(f => f.id === id);
    if (!feature) return;

    if (feature.isCritical && feature.isActive) {
      addNotification(`Safety Alert: Critical safety features cannot be deactivated.`, 'error');
      return;
    }

    if (vehicleState !== VehicleState.PARKED && feature.isActive) {
      addNotification(`Unsafe Action: Feature deactivation only allowed while PARKED.`, 'warning');
      return;
    }

    setFeatures(prev => prev.map(f => f.id === id ? { ...f, isActive: !f.isActive } : f));
    addNotification(`Feature ${!feature.isActive ? 'activated' : 'deactivated'}`, 'info');
  };

  const triggerFota = async (ecuId: string) => {
    if (vehicleState !== VehicleState.PARKED) {
      addNotification("FOTA Update blocked: Vehicle must be PARKED.", "error");
      return;
    }

    setEcus(prev => prev.map(e => e.id === ecuId ? { ...e, status: UpdateStatus.UPDATING, progress: 0 } : e));
    addNotification(`Starting FOTA update for ECU ${ecuId}`, 'info');

    // Simulate progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(res => setTimeout(res, 400));
      
      // Simulate random network failure at 60%
      if (i === 60 && Math.random() > 0.8) {
        setEcus(prev => prev.map(e => e.id === ecuId ? { ...e, status: UpdateStatus.FAILED, progress: i } : e));
        addNotification("Network Interruption detected! Retrying...", "warning");
        await new Promise(res => setTimeout(res, 1500));
        
        // Simulate Rollback
        setEcus(prev => prev.map(e => e.id === ecuId ? { ...e, status: UpdateStatus.ROLLBACK, progress: 0 } : e));
        addNotification("Update Failed. Initiating Safety Rollback to previous stable version.", "error");
        return;
      }

      setEcus(prev => prev.map(e => e.id === ecuId ? { ...e, progress: i } : e));
    }

    setEcus(prev => prev.map(e => {
      if (e.id === ecuId) {
        const [major, minor, patch] = e.version.slice(1).split('.').map(Number);
        const newVersion = `v${major}.${minor + 1}.${patch}`;
        return { ...e, status: UpdateStatus.UPDATED, progress: 100, version: newVersion, lastUpdate: new Date().toLocaleDateString() };
      }
      return e;
    }));
    addNotification(`FOTA Update Successful for ECU ${ecuId}`, 'success');
  };

  return (
    <VehicleContext.Provider value={{
      ecus,
      features,
      vehicleState,
      notifications,
      purchaseFeature,
      toggleFeature,
      triggerFota,
      setVehicleState,
      addNotification
    }}>
      {children}
    </VehicleContext.Provider>
  );
};

export const useVehicle = () => {
  const context = useContext(VehicleContext);
  if (!context) throw new Error("useVehicle must be used within a VehicleProvider");
  return context;
};

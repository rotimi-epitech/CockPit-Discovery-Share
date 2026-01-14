
import React, { useState } from 'react';
import { useVehicle } from '../context/VehicleContext';
import { ChevronRight, ShoppingBag, Car as CarIcon, Battery, Zap, ShieldCheck, MapPin } from 'lucide-react';
import { Feature, VehicleState } from '../types';

const MobileApp: React.FC = () => {
  const { features, vehicleState, purchaseFeature, toggleFeature } = useVehicle();
  const [activeTab, setActiveTab] = useState<'catalog' | 'dashboard'>('catalog');
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

  const purchasedFeatures = features.filter(f => f.isPurchased);

  const CatalogView = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Discover Features</h2>
        <div className="bg-slate-800 p-2 rounded-full">
          <ShoppingBag size={20} className="text-blue-400" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {features.map(feature => (
          <div 
            key={feature.id}
            onClick={() => setSelectedFeature(feature)}
            className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 hover:border-blue-500 cursor-pointer transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-slate-700 p-3 rounded-xl group-hover:bg-blue-600/20 transition-colors">
                {feature.category === 'Driving' && <Zap className="text-blue-400" size={24} />}
                {feature.category === 'Connectivity' && <Zap className="text-blue-400" size={24} />}
                {feature.category === 'Cockpit' && <Zap className="text-blue-400" size={24} />}
                {feature.category === 'Battery' && <Battery className="text-green-400" size={24} />}
              </div>
              <div>
                <h3 className="font-semibold">{feature.name}</h3>
                <p className="text-xs text-slate-400 line-clamp-1">{feature.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-blue-400">
                {feature.isPurchased ? 'Owned' : `$${feature.price}${feature.isSubscription ? '/mo' : ''}`}
              </span>
              <ChevronRight size={18} className="text-slate-600" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const DashboardView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-blue-300 text-xs font-medium uppercase tracking-wider">Model X - Nairobi Fleet</p>
              <h2 className="text-3xl font-black italic">SDV PROTO-01</h2>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${vehicleState === VehicleState.PARKED ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
              {vehicleState}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
              <Battery className="text-green-400 mb-2" />
              <p className="text-2xl font-bold">84%</p>
              <p className="text-xs text-blue-200">Approx. 420 km</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
              <MapPin className="text-red-400 mb-2" />
              <p className="text-sm font-semibold">Nairobi Central</p>
              <p className="text-xs text-blue-200">Last Synced 2m ago</p>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div>
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <ShieldCheck size={20} className="text-blue-400" />
          Active Features
        </h3>
        <div className="space-y-3">
          {purchasedFeatures.length === 0 ? (
            <div className="text-center py-8 bg-slate-900 rounded-2xl border border-dashed border-slate-700">
              <p className="text-slate-500 text-sm">No features purchased yet</p>
            </div>
          ) : (
            purchasedFeatures.map(feature => (
              <div key={feature.id} className="bg-slate-800 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-sm">{feature.name}</h4>
                  <p className="text-xs text-slate-500">
                    {feature.isCritical ? 'Critical System' : 'Standard Service'}
                  </p>
                </div>
                <button
                  onClick={() => toggleFeature(feature.id)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${feature.isActive ? 'bg-blue-600' : 'bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${feature.isActive ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex justify-center">
      {/* Phone Frame */}
      <div className="w-full max-w-[380px] h-[780px] bg-black rounded-[50px] border-[8px] border-slate-800 shadow-2xl flex flex-col overflow-hidden relative">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>
        
        {/* Screen Content */}
        <div className="flex-1 overflow-y-auto p-6 pt-10 scrollbar-hide bg-slate-950">
          {selectedFeature ? (
            <div className="space-y-6">
              <button 
                onClick={() => setSelectedFeature(null)}
                className="text-blue-400 text-sm font-medium"
              >
                &larr; Back to Catalog
              </button>
              
              <div className="bg-slate-800 rounded-3xl p-6 text-center">
                <div className="bg-blue-600/20 p-5 rounded-2xl inline-block mb-4">
                  <Zap className="text-blue-500" size={40} />
                </div>
                <h2 className="text-2xl font-bold">{selectedFeature.name}</h2>
                <p className="text-slate-400 mt-2 text-sm leading-relaxed">{selectedFeature.description}</p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400 text-sm">Cost</span>
                  <span className="font-bold text-white text-lg">
                    ${selectedFeature.price}{selectedFeature.isSubscription ? '/mo' : ''}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400 text-sm">Prerequisites</span>
                  <div className="flex gap-1">
                    {selectedFeature.requiredEcus.map(ecu => (
                      <span key={ecu} className="text-[10px] bg-slate-700 px-2 py-0.5 rounded uppercase font-bold text-slate-300">
                        {ecu}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400 text-sm">Type</span>
                  <span className="text-sm font-semibold">{selectedFeature.isCritical ? 'Mandatory Core' : 'On-Demand'}</span>
                </div>
              </div>

              <button 
                disabled={selectedFeature.isPurchased}
                onClick={() => {
                  purchaseFeature(selectedFeature.id);
                  setSelectedFeature(null);
                }}
                className={`w-full py-4 rounded-2xl font-bold transition-all ${selectedFeature.isPurchased ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'}`}
              >
                {selectedFeature.isPurchased ? 'Already Owned' : selectedFeature.isSubscription ? 'Subscribe Now' : 'One-time Purchase'}
              </button>
            </div>
          ) : (
            activeTab === 'catalog' ? <CatalogView /> : <DashboardView />
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="bg-slate-900/80 backdrop-blur-md border-t border-slate-800 px-8 py-4 flex justify-around items-center">
          <button 
            onClick={() => setActiveTab('catalog')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'catalog' ? 'text-blue-500' : 'text-slate-500'}`}
          >
            <ShoppingBag size={22} />
            <span className="text-[10px] font-bold">Store</span>
          </button>
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-blue-500' : 'text-slate-500'}`}
          >
            <CarIcon size={22} />
            <span className="text-[10px] font-bold">Vehicle</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileApp;


import React from 'react';
import { useVehicle } from '../context/VehicleContext';
import { Bell, ShieldAlert, Cpu, Activity, RefreshCw, CheckCircle2, AlertCircle, PlayCircle, StopCircle } from 'lucide-react';
import { UpdateStatus, VehicleState } from '../types';

const Cockpit: React.FC = () => {
  const { ecus, vehicleState, notifications, setVehicleState, features } = useVehicle();

  const getStatusColor = (status: UpdateStatus) => {
    switch (status) {
      case UpdateStatus.UPDATING: return 'text-blue-400';
      case UpdateStatus.FAILED: return 'text-red-400';
      case UpdateStatus.UPDATED: return 'text-green-400';
      case UpdateStatus.ROLLBACK: return 'text-orange-400';
      default: return 'text-slate-400';
    }
  };

  const getStatusIcon = (status: UpdateStatus) => {
    switch (status) {
      case UpdateStatus.UPDATING: return <RefreshCw size={16} className="animate-spin" />;
      case UpdateStatus.FAILED: return <AlertCircle size={16} />;
      case UpdateStatus.UPDATED: return <CheckCircle2 size={16} />;
      case UpdateStatus.ROLLBACK: return <ShieldAlert size={16} />;
      default: return <Activity size={16} />;
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6 h-[calc(100vh-160px)]">
      {/* Left Panel: Primary Display & Gauges */}
      <div className="col-span-12 lg:col-span-8 bg-slate-900/50 rounded-3xl border border-slate-800 p-8 flex flex-col justify-between overflow-hidden relative">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        
        <div className="flex justify-between items-start relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-3 h-3 rounded-full animate-pulse ${vehicleState === VehicleState.DRIVING ? 'bg-green-500' : 'bg-blue-500'}`}></span>
              <span className="text-slate-400 font-bold tracking-widest text-xs uppercase">{vehicleState === VehicleState.DRIVING ? 'System Online - Dynamic Mode' : 'System Standby - Maintenance Mode'}</span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter italic">NEXUS COCKPIT <span className="text-blue-600 font-mono">v4.2</span></h1>
          </div>
          
          <div className="flex gap-4">
             <button 
                onClick={() => setVehicleState(vehicleState === VehicleState.PARKED ? VehicleState.DRIVING : VehicleState.PARKED)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all border ${vehicleState === VehicleState.PARKED ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700' : 'bg-red-600 border-red-500 text-white animate-pulse'}`}
              >
                {vehicleState === VehicleState.PARKED ? <PlayCircle size={20} /> : <StopCircle size={20} />}
                {vehicleState === VehicleState.PARKED ? 'ENGAGE DRIVE' : 'EMERGENCY PARK'}
              </button>
          </div>
        </div>

        {/* Speedometer Mockup */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-[12rem] font-black italic leading-none tracking-tighter text-white drop-shadow-2xl">
              {vehicleState === VehicleState.DRIVING ? '104' : '0'}
            </div>
            <div className="text-3xl font-bold text-blue-500 tracking-widest -mt-4 uppercase italic">Km/h</div>
            <div className="mt-8 flex gap-8 justify-center">
                <div className="text-center">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Battery</p>
                    <p className="text-2xl font-black text-green-400">84%</p>
                </div>
                <div className="text-center">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Temp</p>
                    <p className="text-2xl font-black text-white">28°C</p>
                </div>
                <div className="text-center">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Range</p>
                    <p className="text-2xl font-black text-blue-400">420 km</p>
                </div>
            </div>
          </div>
        </div>

        {/* Active Features Status Bar */}
        <div className="mt-auto border-t border-slate-800 pt-6 flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {features.filter(f => f.isActive).map(feature => (
            <div key={feature.id} className="bg-blue-600/10 border border-blue-500/30 px-4 py-2 rounded-xl flex items-center gap-2 whitespace-nowrap">
              <ShieldAlert size={14} className="text-blue-400" />
              <span className="text-sm font-bold text-blue-100">{feature.name}</span>
            </div>
          ))}
          {features.filter(f => f.isActive).length === 0 && (
            <p className="text-slate-600 text-sm">No advanced features currently active.</p>
          )}
        </div>
      </div>

      {/* Right Panel: ECU Status & Notifications */}
      <div className="col-span-12 lg:col-span-4 space-y-6 flex flex-col">
        {/* ECU List */}
        <div className="bg-slate-900/50 rounded-3xl border border-slate-800 p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <Cpu size={20} className="text-blue-400" />
            <h2 className="text-lg font-bold">ECU Health Matrix</h2>
          </div>
          <div className="space-y-4">
            {ecus.map(ecu => (
              <div key={ecu.id} className="bg-slate-800/40 rounded-2xl p-4 border border-slate-700/50">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{ecu.domain}</span>
                    <span className="px-2 py-0.5 bg-slate-700 rounded text-[10px] font-mono text-slate-300">{ecu.version}</span>
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold uppercase ${getStatusColor(ecu.status)}`}>
                    {getStatusIcon(ecu.status)}
                    {ecu.status}
                  </div>
                </div>
                {ecu.status === UpdateStatus.UPDATING && (
                  <div className="w-full h-1.5 bg-slate-700 rounded-full mt-3 overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-300 ease-out"
                      style={{ width: `${ecu.progress}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Notifications Feed */}
        <div className="flex-1 bg-slate-900/50 rounded-3xl border border-slate-800 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bell size={20} className="text-blue-400" />
              <h2 className="text-lg font-bold">System Logs</h2>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-800">
            {notifications.map(notif => (
              <div key={notif.id} className={`p-3 rounded-xl border flex gap-3 ${
                notif.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-200' :
                notif.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-200' :
                notif.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-200' :
                'bg-slate-800/50 border-slate-700 text-slate-200'
              }`}>
                <div className="mt-1">
                  {notif.type === 'error' && <AlertCircle size={14} />}
                  {notif.type === 'warning' && <AlertCircle size={14} />}
                  {notif.type === 'success' && <CheckCircle2 size={14} />}
                  {notif.type === 'info' && <Bell size={14} />}
                </div>
                <div>
                  <p className="text-xs leading-relaxed">{notif.message}</p>
                  <p className="text-[10px] opacity-50 mt-1">{notif.timestamp.toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
            {notifications.length === 0 && (
              <p className="text-slate-600 text-xs text-center py-10 italic">No events recorded.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cockpit;

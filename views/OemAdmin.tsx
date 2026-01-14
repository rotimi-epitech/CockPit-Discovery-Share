
import React from 'react';
import { useVehicle } from '../context/VehicleContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Database, TrendingUp, Package, Rocket, Clock, ShieldAlert } from 'lucide-react';
import { UpdateStatus } from '../types';

const MOCK_ANALYTICS = [
  { name: 'Jan', adoption: 1200 },
  { name: 'Feb', adoption: 1900 },
  { name: 'Mar', adoption: 2800 },
  { name: 'Apr', adoption: 3600 },
  { name: 'May', adoption: 4100 },
];

const MOCK_DISTRIBUTION = [
  { name: 'Driving', value: 45 },
  { name: 'Cockpit', value: 25 },
  { name: 'Connectivity', value: 20 },
  { name: 'Battery', value: 10 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const OemAdmin: React.FC = () => {
  const { ecus, triggerFota, features } = useVehicle();

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">OEM Fleet Command</h1>
          <p className="text-slate-400">Regional Operations Center - Sub-Saharan Africa (West)</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2">
             <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Active Fleet</p>
             <p className="text-xl font-black">12,482 <span className="text-green-500 text-sm font-normal ml-1">↑ 12%</span></p>
           </div>
           <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2">
             <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">FOTA Success</p>
             <p className="text-xl font-black">99.2%</p>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Update Campaigns */}
        <div className="col-span-12 lg:col-span-7 space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <Rocket className="text-blue-500" size={24} />
              <h2 className="text-xl font-bold">FOTA Campaign Manager</h2>
            </div>
            
            <div className="overflow-hidden border border-slate-800 rounded-2xl">
              <table className="w-full text-left">
                <thead className="bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-4 text-xs font-black uppercase text-slate-400 tracking-wider">ECU Cluster</th>
                    <th className="px-6 py-4 text-xs font-black uppercase text-slate-400 tracking-wider">Current Ver</th>
                    <th className="px-6 py-4 text-xs font-black uppercase text-slate-400 tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-black uppercase text-slate-400 tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {ecus.map(ecu => (
                    <tr key={ecu.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-white">{ecu.domain}</div>
                        <div className="text-xs text-slate-500 font-mono italic">ID: {ecu.id}</div>
                      </td>
                      <td className="px-6 py-4 font-mono text-blue-400 font-bold">{ecu.version}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          ecu.status === UpdateStatus.UPDATED ? 'bg-green-500/10 text-green-400' :
                          ecu.status === UpdateStatus.UPDATING ? 'bg-blue-500/10 text-blue-400 animate-pulse' :
                          ecu.status === UpdateStatus.FAILED ? 'bg-red-500/10 text-red-400' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          {ecu.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          disabled={ecu.status === UpdateStatus.UPDATING}
                          onClick={() => triggerFota(ecu.id)}
                          className={`px-4 py-2 rounded-lg font-bold text-xs transition-all ${
                            ecu.status === UpdateStatus.UPDATING ? 'bg-slate-800 text-slate-500' : 'bg-blue-600 hover:bg-blue-500 text-white'
                          }`}
                        >
                          Push Update
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl">
              <ShieldAlert size={14} className="text-blue-500" />
              <span>Note: Firmware rollout affects entire region. Safety protocols enforced.</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <Package className="text-green-500" size={24} />
              <h2 className="text-xl font-bold">Marketplace Inventory</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map(f => (
                <div key={f.id} className="p-4 border border-slate-800 rounded-2xl bg-slate-800/20 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold">{f.name}</h4>
                      {f.isCritical && <span className="bg-red-500/20 text-red-400 text-[10px] px-2 py-0.5 rounded font-black">CORE</span>}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{f.description}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
                    <span className="text-sm font-black text-slate-300">${f.price}</span>
                    <button className="text-xs text-blue-400 font-bold hover:underline">Edit Policy</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Analytics */}
        <div className="col-span-12 lg:col-span-5 space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="text-indigo-400" size={24} />
              <h2 className="text-xl font-bold">Feature Adoption Trends</h2>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_ANALYTICS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="adoption" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center gap-2 mb-8">
              <Database className="text-orange-400" size={24} />
              <h2 className="text-xl font-bold">Rev Share by ECU</h2>
            </div>
            <div className="h-[250px] w-full flex flex-col md:flex-row items-center gap-8">
              <div className="w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={MOCK_DISTRIBUTION}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {MOCK_DISTRIBUTION.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4 w-full md:w-48">
                {MOCK_DISTRIBUTION.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                      <span className="text-xs text-slate-400">{item.name}</span>
                    </div>
                    <span className="text-xs font-bold text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 border border-indigo-500/20">
             <div className="flex items-center gap-2 mb-4">
               <Clock className="text-indigo-300" size={20} />
               <h3 className="font-bold">Next Sync Cycle</h3>
             </div>
             <p className="text-3xl font-black mb-1">02:14:55</p>
             <p className="text-xs text-indigo-300 opacity-70">Region-wide firmware integrity scan scheduled across 4 gateway hubs.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OemAdmin;

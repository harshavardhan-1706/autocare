import React, { useState } from 'react';
import { 
  Wrench, 
  Plus, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Flame, 
  Disc, 
  Gauge, 
  BatteryCharging, 
  Zap, 
  Sparkles, 
  Trash2, 
  ChevronRight,
  FileCheck,
  Check
} from 'lucide-react';

export default function MaintenanceSection({ 
  activeCar, 
  maintenanceItems, 
  onOpenLogService, 
  onMarkCompleted,
  onDeleteMaintenance 
}) {
  const [filterType, setFilterType] = useState('all');

  // Filter maintenance items by activeCar
  const carItems = maintenanceItems.filter(item => !item.vehicleId || item.vehicleId === activeCar.id);
  const upcomingItems = carItems.filter(item => item.status !== 'Completed');
  const completedItems = carItems.filter(item => item.status === 'Completed');

  const filteredUpcoming = filterType === 'all' 
    ? upcomingItems 
    : upcomingItems.filter(item => item.type.toLowerCase().includes(filterType.toLowerCase()));

  // Telemetry items for active car
  const telemetry = activeCar.telemetry || {
    oilLifePercent: 78,
    brakePadsFront: 88,
    brakePadsRear: 84,
    tirePressureFL: 32,
    tirePressureFR: 32,
    tirePressureRL: 34,
    tirePressureRR: 34,
    treadDepthMM: 6.8,
    batteryVolts: "13.9V"
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-500">
      
      {/* Header & Log Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#393B42]">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C7F36B]">
              Telemetry Diagnostics
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight mt-1">
            Precision Maintenance
          </h1>
          <p className="text-xs sm:text-sm text-[#A5A6AC] mt-1">
            Real-time component wear diagnostics, factory service intervals, and certified logs for <span className="text-[#F5F5F5] font-semibold">{activeCar.brand} {activeCar.model}</span>.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenLogService}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lime-glow hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Log Service / Repair</span>
          </button>
        </div>
      </div>

      {/* CORE FOUR COMPONENT HEALTH MONITORS (Required by Prompt: Oil, Brakes, Tyres, Battery) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* 1. OIL CHANGE TRACKER */}
        <div className="glass-card p-5 rounded-3xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">Oil Health</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C7F36B]/15 text-[#C7F36B] font-bold">
              {telemetry.oilLifePercent}% LIFE
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs text-[#A5A6AC]">Synthetic 0W-40</span>
              <span className="font-mono text-xl font-bold text-[#F5F5F5]">3,800 km</span>
            </div>
            <div className="w-full bg-[#202126] h-2 rounded-full overflow-hidden border border-[#393B42]">
              <div 
                className="bg-[#C7F36B] h-full rounded-full transition-all duration-700" 
                style={{ width: `${telemetry.oilLifePercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[#A5A6AC]">
              <span>Last: {activeCar.lastOilChangeKm ? `${activeCar.lastOilChangeKm.toLocaleString()} km` : '5,200 km'}</span>
              <span>Next: {activeCar.nextServiceKm ? `${activeCar.nextServiceKm.toLocaleString()} km` : '12,000 km'}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#393B42]/50 text-[11px] text-[#A5A6AC]">
            Viscosity index nominal · Filter clean
          </div>
        </div>

        {/* 2. BRAKE INSPECTION TRACKER */}
        <div className="glass-card p-5 rounded-3xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#38bdf8] border border-[#393B42] flex items-center justify-center">
                <Disc className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">Brake Pads</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#38bdf8]/15 text-[#38bdf8] font-bold">
              OPTIMAL
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[11px] font-mono mb-1">
                <span className="text-[#A5A6AC]">Front Ceramic Pads</span>
                <span className="font-bold text-[#F5F5F5]">{telemetry.brakePadsFront}%</span>
              </div>
              <div className="w-full bg-[#202126] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#38bdf8] h-full rounded-full" style={{ width: `${telemetry.brakePadsFront}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono mb-1">
                <span className="text-[#A5A6AC]">Rear Pads</span>
                <span className="font-bold text-[#F5F5F5]">{telemetry.brakePadsRear}%</span>
              </div>
              <div className="w-full bg-[#202126] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#38bdf8] h-full rounded-full" style={{ width: `${telemetry.brakePadsRear}%` }} />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#393B42]/50 text-[11px] text-[#A5A6AC]">
            PCCB Disc rotors: No microfractures
          </div>
        </div>

        {/* 3. TYRE REPLACEMENT & TPMS MONITOR */}
        <div className="glass-card p-5 rounded-3xl flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center">
                <Gauge className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">TPMS Tyres</span>
            </div>
            <span className="text-[10px] font-mono text-[#A5A6AC]">
              {telemetry.treadDepthMM} mm Tread
            </span>
          </div>

          {/* 4-Wheel Top-Down Pressure Diagram */}
          <div className="grid grid-cols-2 gap-2 p-2 bg-[#202126] rounded-2xl border border-[#393B42] text-center font-mono">
            <div className="p-1 rounded bg-[#17191D] border border-[#393B42]/60">
              <span className="text-[9px] text-[#A5A6AC] block">FL</span>
              <span className="text-xs font-bold text-[#C7F36B]">{telemetry.tirePressureFL} PSI</span>
            </div>
            <div className="p-1 rounded bg-[#17191D] border border-[#393B42]/60">
              <span className="text-[9px] text-[#A5A6AC] block">FR</span>
              <span className="text-xs font-bold text-[#C7F36B]">{telemetry.tirePressureFR} PSI</span>
            </div>
            <div className="p-1 rounded bg-[#17191D] border border-[#393B42]/60">
              <span className="text-[9px] text-[#A5A6AC] block">RL</span>
              <span className="text-xs font-bold text-[#C7F36B]">{telemetry.tirePressureRL} PSI</span>
            </div>
            <div className="p-1 rounded bg-[#17191D] border border-[#393B42]/60">
              <span className="text-[9px] text-[#A5A6AC] block">RR</span>
              <span className="text-xs font-bold text-[#C7F36B]">{telemetry.tirePressureRR} PSI</span>
            </div>
          </div>

          <div className="pt-1 border-t border-[#393B42]/50 text-[11px] text-[#A5A6AC]">
            Michelin Pilot Sport Cup 2 · 80% life
          </div>
        </div>

        {/* 4. BATTERY & ELECTRICAL INSPECTION */}
        <div className="glass-card p-5 rounded-3xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#f59e0b] border border-[#393B42] flex items-center justify-center">
                <BatteryCharging className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">Battery Pack</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#f59e0b]/15 text-[#f59e0b] font-bold">
              {activeCar.batteryHealth || 94}% HEALTH
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs text-[#A5A6AC]">Electrical Voltage</span>
              <span className="font-mono text-xl font-bold text-[#F5F5F5]">{telemetry.batteryVolts}</span>
            </div>
            <div className="w-full bg-[#202126] h-2 rounded-full overflow-hidden border border-[#393B42]">
              <div 
                className="bg-[#f59e0b] h-full rounded-full transition-all duration-700" 
                style={{ width: `${activeCar.batteryHealth || 94}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[#A5A6AC]">
              <span>Alternator: 14.1V Normal</span>
              <span>Cell Delta: 0.02V</span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#393B42]/50 text-[11px] text-[#A5A6AC]">
            Lithium-ion cold cranking amps optimal
          </div>
        </div>

      </div>

      {/* UPCOMING MAINTENANCE TIMELINE */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-[#C7F36B]" />
            <h2 className="text-lg font-bold text-[#F5F5F5]">
              Upcoming Scheduled Interventions
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['all', 'Oil', 'Brakes', 'Tyres', 'Service'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterType(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-mono font-semibold transition-all ${
                  filterType === cat
                    ? 'bg-[#C7F36B] text-black shadow-lime-glow font-bold'
                    : 'bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] border border-[#393B42]'
                }`}
              >
                {cat === 'all' ? 'All Services' : cat}
              </button>
            ))}
          </div>
        </div>

        {filteredUpcoming.length === 0 ? (
          <div className="p-8 text-center rounded-3xl bg-[#17191D] border border-[#393B42] text-[#A5A6AC] text-xs">
            No upcoming maintenance tasks for this vehicle. All systems operating at peak condition!
          </div>
        ) : (
          <div className="space-y-3">
            {filteredUpcoming.map((item) => (
              <div
                key={item.id}
                className="glass-card p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-[#C7F36B]/60"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#202126] border border-[#393B42] group-hover:border-[#C7F36B] flex items-center justify-center text-[#C7F36B] flex-shrink-0 mt-0.5">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-[#F5F5F5]">{item.title}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        item.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                        item.priority === 'High' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                        'bg-[#C7F36B]/20 text-[#C7F36B] border border-[#C7F36B]/30'
                      }`}>
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-xs text-[#A5A6AC] max-w-2xl">{item.notes}</p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#A5A6AC] pt-1">
                      <span>Due: <strong className="text-[#F5F5F5]">{item.dueDate}</strong></span>
                      <span>•</span>
                      <span>Target: <strong className="text-[#F5F5F5]">{item.dueKm ? `${item.dueKm.toLocaleString()} km` : '12,000 km'}</strong></span>
                      <span>•</span>
                      <span>Center: <strong className="text-[#F5F5F5]">{item.center}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 self-end md:self-center">
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-[#A5A6AC] block">EST. COST</span>
                    <span className="font-mono text-base font-bold text-[#C7F36B]">
                      ${(item.estimatedCost || 0).toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => onMarkCompleted(item.id)}
                    className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#202126] hover:bg-[#C7F36B] text-[#C7F36B] hover:text-black border border-[#C7F36B]/40 font-mono text-xs font-bold uppercase tracking-wider transition-all"
                    title="Mark service as performed"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </button>

                  <button
                    onClick={() => onDeleteMaintenance(item.id)}
                    className="w-8 h-8 rounded-xl bg-[#202126] hover:bg-rose-950/40 text-[#A5A6AC] hover:text-rose-400 border border-[#393B42] flex items-center justify-center transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SERVICE HISTORY LOG */}
      <div className="space-y-4 pt-4 border-t border-[#393B42]/50">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#C7F36B]" />
          <h2 className="text-lg font-bold text-[#F5F5F5]">
            Verified Service History & Records
          </h2>
        </div>

        {completedItems.length === 0 ? (
          <div className="p-6 text-center rounded-2xl bg-[#17191D] border border-[#393B42] text-[#A5A6AC] text-xs">
            No completed service records logged yet.
          </div>
        ) : (
          <div className="space-y-3">
            {completedItems.map((item) => (
              <div 
                key={item.id}
                className="p-4 rounded-2xl bg-[#17191D]/80 border border-[#393B42] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center flex-shrink-0">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[#F5F5F5]">{item.title}</div>
                    <div className="text-[11px] text-[#A5A6AC] mt-0.5">
                      Performed at {item.center} · {item.dueDate}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 self-end sm:self-center">
                  <span className="font-mono text-xs font-bold text-[#C7F36B]">
                    ${(item.estimatedCost || 0).toLocaleString()} Paid
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30 font-bold uppercase">
                    Certified OEM
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

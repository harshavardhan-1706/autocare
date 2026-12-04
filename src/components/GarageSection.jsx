import React from 'react';
import { 
  Plus, 
  Car, 
  Fuel, 
  Calendar, 
  Gauge, 
  CheckCircle2, 
  Trash2, 
  Edit3, 
  ArrowUpRight, 
  Zap, 
  ShieldCheck, 
  Sparkles,
  Sliders
} from 'lucide-react';

export default function GarageSection({ 
  vehicles, 
  activeCarId, 
  onSelectCar, 
  onOpenAddVehicle, 
  onOpenCarDetails,
  onDeleteCar,
  onNavigateTab
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-500">
      
      {/* Header and Add Vehicle CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#393B42]">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C7F36B]">
              Personal Stable
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight mt-1">
            My Garage Fleet
          </h1>
          <p className="text-xs sm:text-sm text-[#A5A6AC] mt-1">
            High-performance vehicle telemetry, service schedules, and digital health records.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenAddVehicle}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lime-glow hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Vehicle</span>
          </button>
        </div>
      </div>

      {/* Fleet Overview Telemetrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#A5A6AC]">Total Fleet</span>
            <div className="font-mono text-2xl font-bold text-[#F5F5F5]">{vehicles.length} Vehicles</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#202126] border border-[#393B42] flex items-center justify-center text-[#C7F36B]">
            <Car className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#A5A6AC]">Combined Mileage</span>
            <div className="font-mono text-2xl font-bold text-[#F5F5F5]">
              {vehicles.reduce((sum, v) => sum + (v.currentMileage || 0), 0).toLocaleString()} km
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#202126] border border-[#393B42] flex items-center justify-center text-[#38bdf8]">
            <Gauge className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#A5A6AC]">Average Health</span>
            <div className="font-mono text-2xl font-bold text-[#C7F36B]">
              {Math.round(vehicles.reduce((sum, v) => sum + (v.healthScore || 95), 0) / (vehicles.length || 1))}% Optimal
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#202126] border border-[#393B42] flex items-center justify-center text-[#C7F36B]">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#A5A6AC]">Next Scheduled</span>
            <div className="font-mono text-xl font-bold text-[#F5F5F5]">Dec 15, 2026</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#202126] border border-[#393B42] flex items-center justify-center text-[#f59e0b]">
            <Calendar className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* VEHICLES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {vehicles.map((vehicle) => {
          const isActive = vehicle.id === activeCarId;

          return (
            <div 
              key={vehicle.id}
              className={`rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                isActive 
                  ? 'bg-gradient-to-b from-[#1c1e23] to-[#17191D] border-[#C7F36B] shadow-lime-glow' 
                  : 'bg-[#17191D] border-[#393B42] hover:border-[#393B42]/90 hover:shadow-panel'
              }`}
            >
              {/* Vehicle Image Container (Large rounded container as per design instruction) */}
              <div className="relative h-56 w-full bg-[#121417] overflow-hidden group">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.brand} ${vehicle.model}`}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#17191D] via-transparent to-black/40" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider bg-[#17191D]/80 backdrop-blur-md text-[#F5F5F5] border border-[#393B42]">
                    {vehicle.year}
                  </span>
                  <span className="px-3 py-1 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider bg-[#17191D]/80 backdrop-blur-md text-[#C7F36B] border border-[#C7F36B]/30">
                    {vehicle.fuelType}
                  </span>
                </div>

                {/* Active Cockpit Indicator */}
                {isActive && (
                  <div className="absolute top-4 right-4 flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-[#C7F36B] text-black text-xs font-extrabold uppercase font-mono shadow-lime-glow">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Cockpit Active</span>
                  </div>
                )}

                {/* Registration Plate Tag */}
                <div className="absolute bottom-3 left-4">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-[#202126]/90 backdrop-blur-md text-[#F5F5F5] border border-[#393B42] shadow-sm">
                    {vehicle.plate}
                  </span>
                </div>
              </div>

              {/* Vehicle Info & Details */}
              <div className="p-6 space-y-5">
                
                {/* Title & Variant */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#F5F5F5]">
                      {vehicle.brand} <span className="text-[#C7F36B]">{vehicle.model}</span>
                    </h3>
                    <p className="text-xs text-[#A5A6AC] mt-0.5">
                      {vehicle.variant || `${vehicle.power} · High Performance`}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-[#A5A6AC] block uppercase">Health Score</span>
                    <span className="text-base font-mono font-bold text-[#C7F36B]">
                      {vehicle.healthScore || 98}%
                    </span>
                  </div>
                </div>

                {/* Specs Pill Grid (Fuel, Mileage, Year, VIN) */}
                <div className="grid grid-cols-3 gap-3 bg-[#202126] p-3 rounded-2xl border border-[#393B42]">
                  <div>
                    <span className="text-[9px] font-mono uppercase text-[#A5A6AC] block">Mileage</span>
                    <span className="font-mono text-xs font-bold text-[#F5F5F5]">
                      {(vehicle.currentMileage || 0).toLocaleString()} km
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-[#A5A6AC] block">Power Output</span>
                    <span className="font-mono text-xs font-bold text-[#F5F5F5]">
                      {vehicle.power || '525 HP'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-[#A5A6AC] block">Next Service</span>
                    <span className="font-mono text-xs font-bold text-[#C7F36B]">
                      {vehicle.nextServiceDate || 'Dec 15'}
                    </span>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-[#393B42]/50">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onOpenCarDetails(vehicle)}
                      className="px-4 py-2 rounded-xl bg-[#292B32] hover:bg-[#393B42] text-xs font-semibold text-[#F5F5F5] transition-all flex items-center space-x-1.5"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A5A6AC]" />
                    </button>

                    {vehicles.length > 1 && (
                      <button
                        onClick={() => onDeleteCar(vehicle.id)}
                        className="w-8 h-8 rounded-xl bg-[#202126] hover:bg-rose-950/40 text-[#A5A6AC] hover:text-rose-400 border border-[#393B42] flex items-center justify-center transition-all"
                        title="Delete vehicle from garage"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {!isActive ? (
                    <button
                      onClick={() => {
                        onSelectCar(vehicle.id);
                        onNavigateTab('cockpit');
                      }}
                      className="px-4 py-2 rounded-xl bg-[#202126] hover:bg-[#C7F36B] text-[#C7F36B] hover:text-black font-mono font-bold text-xs uppercase tracking-wider border border-[#C7F36B]/40 transition-all flex items-center space-x-1.5"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Set as Active</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onNavigateTab('cockpit')}
                      className="px-4 py-2 rounded-xl bg-[#C7F36B] text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 shadow-lime-glow"
                    >
                      <span>Open Cockpit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

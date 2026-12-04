import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Unlock, 
  Wind, 
  Flashlight, 
  AlertCircle, 
  Battery, 
  Fuel, 
  Wrench, 
  Home, 
  Layers, 
  PlusCircle, 
  Clock, 
  User, 
  ChevronRight, 
  Sparkles,
  CheckCircle2,
  Bell
} from 'lucide-react';

export default function MobileCompanionModal({ 
  isOpen, 
  onClose, 
  activeCar, 
  onNavigateTab, 
  onOpenAddService 
}) {
  const [isLocked, setIsLocked] = useState(true);
  const [climateActive, setClimateActive] = useState(false);
  const [lightsFlashing, setLightsFlashing] = useState(false);
  const [mobileTab, setMobileTab] = useState('home');
  const [scanRunning, setScanRunning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  if (!isOpen) return null;

  const handleRemoteLock = () => {
    setIsLocked(!isLocked);
  };

  const handleToggleClimate = () => {
    setClimateActive(!climateActive);
  };

  const handleFlashLights = () => {
    setLightsFlashing(true);
    setTimeout(() => setLightsFlashing(false), 2000);
  };

  const handleRunHealthScan = () => {
    setScanRunning(true);
    setScanResult(null);
    setTimeout(() => {
      setScanRunning(false);
      setScanResult('All 48 ECU modules verified nominal · 0 fault codes');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      
      {/* Mobile Device Frame */}
      <div className="relative w-full max-w-[380px] h-[780px] bg-[#121417] rounded-[48px] border-4 border-[#393B42] shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(199,243,107,0.15)] flex flex-col overflow-hidden select-none">
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-b-2xl z-40 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-[#1c1e23] mr-2" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#393B42]" />
        </div>

        {/* Close Button on frame top right */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 z-40 w-7 h-7 rounded-full bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] border border-[#393B42] flex items-center justify-center text-xs"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        {/* APP SCREEN CONTENT */}
        <div className="flex-1 overflow-y-auto px-5 pt-8 pb-20 space-y-4">
          
          {/* Top Status Bar */}
          <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-[#A5A6AC]">
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-[#F5F5F5]">911 CONNECT</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B] animate-pulse" />
            </div>
            <span>LTE 5G · 100%</span>
          </div>

          {/* Vehicle Header & Name */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#A5A6AC]">Selected Supercar</span>
              <h2 className="text-lg font-extrabold text-[#F5F5F5] leading-tight">
                {activeCar.brand} {activeCar.model}
              </h2>
              <span className="font-mono text-[10px] text-[#C7F36B]">{activeCar.plate}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#202126] border border-[#393B42] flex items-center justify-center text-[#C7F36B]">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          {/* LARGE VEHICLE IMAGE CARD (As requested in prompt) */}
          <div className={`relative rounded-3xl bg-[#17191D] border transition-all p-3 overflow-hidden shadow-panel ${
            lightsFlashing ? 'border-[#C7F36B] shadow-lime-glow' : 'border-[#393B42]'
          }`}>
            <img
              src={activeCar.image}
              alt="Vehicle"
              className="w-full h-36 object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.8)]"
            />
            {lightsFlashing && (
              <div className="absolute inset-0 bg-[#C7F36B]/20 animate-pulse pointer-events-none rounded-3xl" />
            )}

            <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono bg-[#202126]/90 backdrop-blur-md px-2.5 py-1 rounded-xl border border-[#393B42]">
              <span className="text-[#A5A6AC]">STATUS:</span>
              <span className="text-[#C7F36B] font-bold">
                {isLocked ? 'DOORS SECURED' : 'DOORS UNLOCKED'}
              </span>
            </div>
          </div>

          {/* COMPACT VEHICLE TELEMETRY & BATTERY / FUEL */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-[#17191D] p-3 rounded-2xl border border-[#393B42] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#A5A6AC]">
                <span className="text-[9px] font-mono uppercase">Range / Fuel</span>
                <Fuel className="w-3.5 h-3.5 text-[#C7F36B]" />
              </div>
              <div className="mt-1">
                <span className="font-mono text-lg font-bold text-[#F5F5F5]">
                  {activeCar.fuelLevel || 82}%
                </span>
                <span className="text-[10px] font-mono text-[#A5A6AC] block">~520 km Est.</span>
              </div>
            </div>

            <div className="bg-[#17191D] p-3 rounded-2xl border border-[#393B42] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[#A5A6AC]">
                <span className="text-[9px] font-mono uppercase">Odometer</span>
                <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
              </div>
              <div className="mt-1">
                <span className="font-mono text-lg font-bold text-[#F5F5F5]">
                  {(activeCar.currentMileage || 8420).toLocaleString()}
                </span>
                <span className="text-[10px] font-mono text-[#A5A6AC] block">Kilometres</span>
              </div>
            </div>
          </div>

          {/* LAST SERVICE & NEXT SCHEDULED */}
          <div className="bg-[#17191D] p-3 rounded-2xl border border-[#393B42] space-y-1 text-xs">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#A5A6AC]">Last Service:</span>
              <span className="font-mono font-bold text-[#F5F5F5]">{activeCar.lastServiceDate || 'Jun 18, 2026'}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-[#A5A6AC]">Next Inspection:</span>
              <span className="font-mono font-bold text-[#C7F36B]">{activeCar.nextServiceDate || 'Dec 15, 2026'} (24d)</span>
            </div>
          </div>

          {/* QUICK ACTION BUTTONS (Lock, Climate, Flash, Health Scan) */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase text-[#A5A6AC] tracking-wider block">
              Quick Remote Commands
            </span>

            <div className="grid grid-cols-3 gap-2">
              
              {/* Lock / Unlock */}
              <button
                onClick={handleRemoteLock}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                  isLocked 
                    ? 'bg-[#17191D] border-[#393B42] text-[#F5F5F5]' 
                    : 'bg-[#C7F36B] text-black border-[#C7F36B] font-bold shadow-lime-glow'
                }`}
              >
                {isLocked ? <Lock className="w-4 h-4 text-[#C7F36B]" /> : <Unlock className="w-4 h-4" />}
                <span className="text-[10px] font-mono">{isLocked ? 'Lock' : 'Unlocked'}</span>
              </button>

              {/* Climate Pre-condition */}
              <button
                onClick={handleToggleClimate}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                  climateActive 
                    ? 'bg-[#38bdf8] text-black border-[#38bdf8] font-bold' 
                    : 'bg-[#17191D] border-[#393B42] text-[#F5F5F5]'
                }`}
              >
                <Wind className="w-4 h-4 text-[#38bdf8]" />
                <span className="text-[10px] font-mono">{climateActive ? '22°C AC On' : 'Pre-Heat'}</span>
              </button>

              {/* Flash Lights / Horn */}
              <button
                onClick={handleFlashLights}
                className="p-3 rounded-2xl bg-[#17191D] border border-[#393B42] hover:border-[#C7F36B] flex flex-col items-center justify-center space-y-1 text-[#F5F5F5] transition-all"
              >
                <Flashlight className="w-4 h-4 text-[#f59e0b]" />
                <span className="text-[10px] font-mono">Flash Headlights</span>
              </button>

            </div>

            {/* Diagnostics Scan Button */}
            <button
              onClick={handleRunHealthScan}
              disabled={scanRunning}
              className="w-full py-2.5 rounded-2xl bg-[#202126] hover:bg-[#292B32] border border-[#393B42] hover:border-[#C7F36B] text-xs font-mono font-bold text-[#F5F5F5] transition-all flex items-center justify-center space-x-2"
            >
              <Wrench className={`w-3.5 h-3.5 text-[#C7F36B] ${scanRunning ? 'animate-spin' : ''}`} />
              <span>{scanRunning ? 'Scanning Vehicle CAN Bus...' : 'Run Wireless Health Scan'}</span>
            </button>

            {scanResult && (
              <div className="p-2 rounded-xl bg-[#C7F36B]/15 border border-[#C7F36B]/30 text-[10px] font-mono text-[#C7F36B] text-center">
                ✓ {scanResult}
              </div>
            )}
          </div>

        </div>

        {/* BOTTOM NAVIGATION (Home, Garage, Add, History, Profile as requested) */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-[#17191D]/95 backdrop-blur-xl border-t border-[#393B42] px-3 flex items-center justify-around z-30">
          
          <button 
            onClick={() => setMobileTab('home')}
            className={`flex flex-col items-center space-y-0.5 ${
              mobileTab === 'home' ? 'text-[#C7F36B]' : 'text-[#A5A6AC]'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="text-[9px] font-mono">Home</span>
          </button>

          <button 
            onClick={() => {
              onClose();
              onNavigateTab('garage');
            }}
            className="flex flex-col items-center space-y-0.5 text-[#A5A6AC] hover:text-[#F5F5F5]"
          >
            <Layers className="w-4 h-4" />
            <span className="text-[9px] font-mono">Garage</span>
          </button>

          <button 
            onClick={() => {
              onClose();
              onOpenAddService();
            }}
            className="w-10 h-10 -mt-4 rounded-full bg-[#C7F36B] text-black flex items-center justify-center shadow-lime-glow hover:scale-105 active:scale-95 transition-all"
          >
            <PlusCircle className="w-6 h-6 stroke-[2.5]" />
          </button>

          <button 
            onClick={() => {
              onClose();
              onNavigateTab('maintenance');
            }}
            className="flex flex-col items-center space-y-0.5 text-[#A5A6AC] hover:text-[#F5F5F5]"
          >
            <Clock className="w-4 h-4" />
            <span className="text-[9px] font-mono">History</span>
          </button>

          <button 
            onClick={() => {
              onClose();
              onNavigateTab('about');
            }}
            className="flex flex-col items-center space-y-0.5 text-[#A5A6AC] hover:text-[#F5F5F5]"
          >
            <User className="w-4 h-4" />
            <span className="text-[9px] font-mono">Profile</span>
          </button>

        </div>

      </div>

    </div>
  );
}

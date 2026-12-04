import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Navigation, 
  Sun, 
  Thermometer, 
  Armchair, 
  Palette, 
  Plus, 
  Wrench, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  Compass, 
  Sparkles, 
  Flame, 
  Zap, 
  Settings, 
  Phone, 
  Sliders, 
  Search,
  Maximize2,
  ChevronRight,
  TrendingUp,
  Award,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import DigitalGauge from './DigitalGauge';

export default function CockpitDashboard({ 
  activeCar, 
  vehicles, 
  onSelectCar, 
  onNavigateTab, 
  onOpenAddService,
  cabinSettings,
  onUpdateCabinSettings,
  soundEnabled
}) {
  // Speed simulation / interactive gauge
  const [speed, setSpeed] = useState(100);
  const [driveMode, setDriveMode] = useState(cabinSettings?.driveMode || 'SPORT');
  const [climateTemp, setClimateTemp] = useState(cabinSettings?.climateTemp || 24);
  const [seatAngle, setSeatAngle] = useState(cabinSettings?.seatAngle || 35);
  const [backlightColor, setBacklightColor] = useState(cabinSettings?.backlightColor || '#C7F36B');
  const [isPlayingMusic, setIsPlayingMusic] = useState(cabinSettings?.audioPlaying ?? true);
  const [musicProgress, setMusicProgress] = useState(85);
  const [activeSideNav, setActiveSideNav] = useState('home');
  const [emergencyAlert, setEmergencyAlert] = useState(false);

  // Sync state changes to cabin settings
  useEffect(() => {
    onUpdateCabinSettings({
      climateTemp,
      seatAngle,
      backlightColor,
      driveMode,
      audioPlaying: isPlayingMusic
    });
  }, [climateTemp, seatAngle, backlightColor, driveMode, isPlayingMusic]);

  // Subtle speed tick animation to feel alive
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const target = driveMode === 'TRACK' ? 140 : driveMode === 'SPORT' ? 100 : 70;
        const next = Math.max(0, Math.min(260, prev + delta));
        return Math.abs(next - target) > 20 ? target : next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, [driveMode]);

  // Music progress timer
  useEffect(() => {
    if (!isPlayingMusic) return;
    const timer = setInterval(() => {
      setMusicProgress(prev => (prev >= 222 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlayingMusic]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const ambientColors = [
    { name: 'Lime Glow', hex: '#C7F36B' },
    { name: 'Cyber Ice', hex: '#38bdf8' },
    { name: 'Ruby Sport', hex: '#f43f5e' },
    { name: 'Warm Ivory', hex: '#fef08a' },
    { name: 'Deep Violet', hex: '#a855f7' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Welcome & Driver Status Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#17191D] p-4 sm:p-6 rounded-3xl border border-[#393B42] shadow-panel">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#202126] to-[#292B32] border-2 border-[#C7F36B] p-0.5 shadow-lime-glow overflow-hidden flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
                alt="Driver profile" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#C7F36B] rounded-full border-2 border-[#17191D] flex items-center justify-center">
              <CheckCircle2 className="w-2.5 h-2.5 text-black" />
            </span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg sm:text-xl font-bold text-[#F5F5F5]">
                Welcome Back, Alexander
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30">
                VIP DRIVER
              </span>
            </div>
            <p className="text-xs text-[#A5A6AC] mt-0.5">
              Cockpit online · Telemetry synced with <span className="text-[#F5F5F5] font-semibold">{activeCar.brand} {activeCar.model}</span>
            </p>
          </div>
        </div>

        {/* Drive Mode Selector Pills */}
        <div className="flex items-center space-x-1.5 bg-[#202126] p-1.5 rounded-2xl border border-[#393B42] self-start md:self-auto">
          {['ECO', 'COMFORT', 'SPORT', 'TRACK'].map((mode) => (
            <button
              key={mode}
              onClick={() => setDriveMode(mode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                driveMode === mode
                  ? 'bg-[#C7F36B] text-black shadow-lime-glow'
                  : 'text-[#A5A6AC] hover:text-[#F5F5F5] hover:bg-[#292B32]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN COCKPIT CONSOLE (Inspired Directly by Reference Image 1 & 2) */}
      <div 
        className="relative rounded-4xl bg-gradient-to-b from-[#1c1e23] via-[#17191D] to-[#121417] border-2 border-[#393B42] p-4 sm:p-6 lg:p-8 shadow-cockpit overflow-hidden transition-all duration-500"
        style={{
          boxShadow: `0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 50px -15px ${backlightColor}25`
        }}
      >
        {/* Subtle Ambient Backlight Glow Layer */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 transition-all duration-700 blur-3xl"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${backlightColor} 0%, transparent 70%)`
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT QUICK LAUNCHER STRIP (From Reference Image 1) */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-between py-2 border-r border-[#393B42]/50 pr-4">
            <div className="flex flex-col items-center space-y-4">
              <button 
                onClick={() => setActiveSideNav('home')}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                  activeSideNav === 'home'
                    ? 'bg-[#C7F36B] text-black shadow-lime-glow scale-105'
                    : 'bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] hover:bg-[#292B32]'
                }`}
                title="Cockpit Overview"
              >
                <Sun className="w-5 h-5" />
              </button>

              <button 
                onClick={() => setActiveSideNav('nav')}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                  activeSideNav === 'nav'
                    ? 'bg-[#C7F36B] text-black shadow-lime-glow'
                    : 'bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] hover:bg-[#292B32]'
                }`}
                title="Navigation"
              >
                <Navigation className="w-5 h-5" />
              </button>

              <button 
                onClick={() => onNavigateTab('maintenance')}
                className="w-12 h-12 rounded-2xl bg-[#202126] text-[#A5A6AC] hover:text-[#C7F36B] hover:bg-[#292B32] flex items-center justify-center transition-all"
                title="Diagnostics & Maintenance"
              >
                <Wrench className="w-5 h-5" />
              </button>

              <button 
                onClick={() => setActiveSideNav('phone')}
                className="w-12 h-12 rounded-2xl bg-[#202126] text-[#A5A6AC] hover:text-[#C7F36B] hover:bg-[#292B32] flex items-center justify-center transition-all"
                title="Handsfree Communication"
              >
                <Phone className="w-5 h-5" />
              </button>

              <button 
                onClick={() => onNavigateTab('garage')}
                className="w-12 h-12 rounded-2xl bg-[#202126] text-[#A5A6AC] hover:text-[#C7F36B] hover:bg-[#292B32] flex items-center justify-center transition-all"
                title="Garage Fleet"
              >
                <Sliders className="w-5 h-5" />
              </button>
            </div>

            <button 
              onClick={() => onNavigateTab('analytics')}
              className="w-10 h-10 rounded-xl bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] flex items-center justify-center transition-all"
              title="System Telemetry"
            >
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>

          {/* CENTER COCKPIT SHOWCASE (Vehicle + Gauges + Controls) */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            
            {/* TOP GAUGES & ROUTE WAYPOINT HEADER */}
            <div className="flex items-center justify-around sm:justify-between px-2 pt-1">
              
              {/* Left Dial: Battery / Power Status */}
              <div className="flex flex-col items-center">
                <DigitalGauge
                  value={activeCar.fuelLevel || 82}
                  maxValue={100}
                  label={activeCar.fuelType.includes('Electric') ? 'Battery' : 'Fuel / Power'}
                  unit="%"
                  size={155}
                  type="battery"
                  sublabel={activeCar.fuelType.includes('Electric') ? '800V High Voltage' : 'Ron 98 Super'}
                  glowColor={backlightColor}
                />
              </div>

              {/* Center Waypoint Indicator (From Reference Image 1) */}
              <div className="flex flex-col items-center px-4 py-2 rounded-2xl bg-[#202126]/80 border border-[#393B42] backdrop-blur-md shadow-panel">
                <div className="flex items-center space-x-2 text-[#C7F36B]">
                  <Navigation className="w-4 h-4 animate-bounce" />
                  <span className="font-mono text-sm font-extrabold tracking-tight">↑ 1 km</span>
                </div>
                <span className="text-[11px] font-semibold text-[#F5F5F5] mt-0.5">
                  Belvederer Allee · Route A8
                </span>
                <span className="text-[9px] font-mono uppercase text-[#A5A6AC] tracking-wider">
                  Nürburgring Sector 3
                </span>
              </div>

              {/* Right Dial: Speedometer */}
              <div className="flex flex-col items-center">
                <DigitalGauge
                  value={speed}
                  maxValue={280}
                  label="Speedometer"
                  unit="km/h"
                  size={155}
                  type="speed"
                  sublabel={`${driveMode} MODE`}
                  glowColor={backlightColor}
                />
              </div>
            </div>

            {/* VEHICLE VISUAL SHOWCASE ON GLOWING RADAR PLATFORM */}
            <div className="relative flex flex-col items-center justify-center py-4 my-2">
              
              {/* Radar Rings Platform (Reference Inspired Concentric Glowing Rings) */}
              <div className="absolute w-[320px] sm:w-[480px] lg:w-[540px] h-[130px] sm:h-[180px] rounded-full border border-[#393B42] flex items-center justify-center pointer-events-none mt-24">
                {/* Outer animated radar pulse ring */}
                <div 
                  className="w-full h-full rounded-full border border-[#C7F36B]/40 animate-radar-pulse"
                  style={{
                    borderColor: `${backlightColor}60`,
                    boxShadow: `0 0 40px ${backlightColor}20`
                  }}
                />
                
                {/* Middle ring */}
                <div 
                  className="absolute w-[80%] h-[78%] rounded-full border border-dashed border-[#C7F36B]/30 animate-radar-spin"
                  style={{ borderColor: `${backlightColor}40` }}
                />

                {/* Inner glowing platform pad */}
                <div 
                  className="absolute w-[62%] h-[60%] rounded-full bg-gradient-to-t from-[#C7F36B]/15 to-transparent blur-md"
                  style={{ background: `radial-gradient(ellipse at center, ${backlightColor}20 0%, transparent 70%)` }}
                />
              </div>

              {/* Vehicle Hero Cutout Image */}
              <div className="relative z-10 w-full max-w-[500px] sm:max-w-[560px] flex items-center justify-center transition-all duration-700 animate-float-car">
                <img
                  src={activeCar.image}
                  alt={`${activeCar.brand} ${activeCar.model}`}
                  className="w-full max-h-[260px] object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.9)] transform hover:scale-105 transition-transform duration-500 rounded-3xl"
                />

                {/* Status Overlays */}
                <div className="absolute top-0 left-2 bg-[#17191D]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#393B42] text-xs">
                  <span className="font-mono text-[10px] text-[#A5A6AC] block">CHASSIS HEALTH</span>
                  <span className="font-mono font-bold text-[#C7F36B]">{activeCar.healthScore}% OPTIMAL</span>
                </div>

                <div className="absolute top-0 right-2 bg-[#17191D]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#393B42] text-xs">
                  <span className="font-mono text-[10px] text-[#A5A6AC] block">TPMS SENSORS</span>
                  <span className="font-mono font-bold text-[#F5F5F5]">32 / 34 PSI OK</span>
                </div>
              </div>

              {/* Vehicle Model & Registration Badge */}
              <div className="relative z-10 mt-3 flex items-center space-x-3 bg-[#17191D]/95 px-5 py-2 rounded-2xl border border-[#393B42] shadow-panel">
                <span className="text-sm font-bold text-[#F5F5F5] tracking-wide">
                  {activeCar.brand} {activeCar.model}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
                <span className="font-mono text-xs font-semibold text-[#A5A6AC] bg-[#202126] px-2 py-0.5 rounded border border-[#393B42]">
                  {activeCar.plate}
                </span>
              </div>
            </div>

            {/* BOTTOM QUICK CONTROLS (From Reference Image 1 & 2) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              
              {/* Climate Control 24°C */}
              <div className="p-3.5 rounded-2xl bg-[#202126] border border-[#393B42] hover:border-[#C7F36B]/40 transition-all flex flex-col justify-between shadow-panel">
                <div className="flex items-center justify-between text-[#A5A6AC]">
                  <span className="text-[11px] font-medium uppercase font-mono">Climate</span>
                  <Thermometer className="w-4 h-4 text-[#C7F36B]" />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-mono text-xl font-bold text-[#F5F5F5]">{climateTemp}°C</span>
                  <div className="flex items-center space-x-1">
                    <button 
                      onClick={() => setClimateTemp(prev => Math.max(16, prev - 1))}
                      className="w-6 h-6 rounded-lg bg-[#292B32] hover:bg-[#393B42] text-xs font-bold text-[#F5F5F5] flex items-center justify-center transition-colors"
                    >
                      -
                    </button>
                    <button 
                      onClick={() => setClimateTemp(prev => Math.min(30, prev + 1))}
                      className="w-6 h-6 rounded-lg bg-[#292B32] hover:bg-[#393B42] text-xs font-bold text-[#F5F5F5] flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Seat Adjustment 35° */}
              <div className="p-3.5 rounded-2xl bg-[#202126] border border-[#393B42] hover:border-[#C7F36B]/40 transition-all flex flex-col justify-between shadow-panel">
                <div className="flex items-center justify-between text-[#A5A6AC]">
                  <span className="text-[11px] font-medium uppercase font-mono">Seat Incline</span>
                  <Armchair className="w-4 h-4 text-[#C7F36B]" />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-mono text-xl font-bold text-[#F5F5F5]">{seatAngle}°</span>
                  <div className="flex items-center space-x-1">
                    <button 
                      onClick={() => setSeatAngle(prev => Math.max(15, prev - 5))}
                      className="w-6 h-6 rounded-lg bg-[#292B32] hover:bg-[#393B42] text-xs font-bold text-[#F5F5F5] flex items-center justify-center transition-colors"
                    >
                      -
                    </button>
                    <button 
                      onClick={() => setSeatAngle(prev => Math.min(60, prev + 5))}
                      className="w-6 h-6 rounded-lg bg-[#292B32] hover:bg-[#393B42] text-xs font-bold text-[#F5F5F5] flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Ambient Backlighting Picker */}
              <div className="p-3.5 rounded-2xl bg-[#202126] border border-[#393B42] hover:border-[#C7F36B]/40 transition-all flex flex-col justify-between shadow-panel">
                <div className="flex items-center justify-between text-[#A5A6AC]">
                  <span className="text-[11px] font-medium uppercase font-mono">Backlighting</span>
                  <Palette className="w-4 h-4 text-[#C7F36B]" />
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  {ambientColors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setBacklightColor(color.hex)}
                      title={color.name}
                      className={`w-5 h-5 rounded-full transition-transform ${
                        backlightColor === color.hex ? 'scale-125 ring-2 ring-white shadow-sm' : 'hover:scale-110 opacity-70'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Quick Action Diagnostic Button */}
              <button 
                onClick={onOpenAddService}
                className="p-3.5 rounded-2xl bg-[#292B32] border border-[#393B42] hover:border-[#C7F36B] hover:bg-[#292B32]/80 transition-all flex items-center justify-between group shadow-panel text-left"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#A5A6AC] block">Schedule</span>
                  <span className="text-xs font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
                    Service Log
                  </span>
                </div>
                <div className="w-7 h-7 rounded-xl bg-[#202126] group-hover:bg-[#C7F36B] group-hover:text-black flex items-center justify-center transition-all text-[#A5A6AC]">
                  <Plus className="w-4 h-4" />
                </div>
              </button>

            </div>

          </div>

          {/* RIGHT COCKPIT WIDGETS (GPS Route Map & Media Player) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            
            {/* GPS ROUTE MAP CARD (From Reference Image 1) */}
            <div className="relative rounded-3xl bg-[#17191D] border border-[#393B42] p-4 overflow-hidden shadow-panel flex flex-col justify-between min-h-[220px]">
              
              {/* Stylized dark satellite map background with neon lime route */}
              <div className="absolute inset-0 opacity-40 bg-[#121417] pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 300 220" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="40" x2="300" y2="40" stroke="#292B32" strokeWidth="1" />
                  <line x1="0" y1="110" x2="300" y2="110" stroke="#292B32" strokeWidth="1" />
                  <line x1="0" y1="180" x2="300" y2="180" stroke="#292B32" strokeWidth="1" />
                  <line x1="80" y1="0" x2="80" y2="220" stroke="#292B32" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="220" stroke="#292B32" strokeWidth="1" />

                  {/* Navigation Route Line (Neon Lime) */}
                  <path
                    d="M 40,30 L 120,60 L 120,130 L 220,160 L 260,195"
                    fill="none"
                    stroke="#C7F36B"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="drop-shadow(0 0 8px #C7F36B)"
                  />

                  {/* Start Point */}
                  <circle cx="40" cy="30" r="5" fill="#FFFFFF" stroke="#C7F36B" strokeWidth="2" />
                  {/* Waypoint */}
                  <circle cx="120" cy="130" r="4" fill="#C7F36B" />
                  {/* Destination Marker */}
                  <polygon points="260,185 270,195 250,195" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Map Header */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-[#C7F36B] animate-ping" />
                  <span className="text-xs font-mono font-bold text-[#F5F5F5] uppercase tracking-wider">
                    Satellite GPS
                  </span>
                </div>
                <button 
                  onClick={() => alert("Satellite 3D Map expanded: Waypoint locked to Nürburgring Nordschleife.")}
                  className="w-7 h-7 rounded-lg bg-[#202126]/80 border border-[#393B42] flex items-center justify-center text-[#A5A6AC] hover:text-[#C7F36B]"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Map Footer Route Details Pill */}
              <div className="relative z-10 mt-auto bg-[#202126]/90 backdrop-blur-md p-3 rounded-2xl border border-[#393B42] space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-[#C7F36B]">5 km left</span>
                  <span className="text-[#A5A6AC]">ETA 14:04</span>
                </div>

                {/* Progress mini bar */}
                <div className="w-full bg-[#17191D] h-1.5 rounded-full overflow-hidden border border-[#393B42]">
                  <div className="bg-[#C7F36B] h-full rounded-full w-[70%]" />
                </div>
                
                <div className="text-[10px] text-[#A5A6AC] truncate">
                  Via A8 Autobahn · Clear Traffic
                </div>
              </div>
            </div>

            {/* DARK MEDIA PLAYER (From Reference Image 1 & 2) */}
            <div className="rounded-3xl bg-[#17191D] border border-[#393B42] p-4 shadow-panel flex flex-col justify-between">
              
              <div className="flex items-center space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=200&q=80"
                  alt="Album cover"
                  className="w-12 h-12 rounded-xl object-cover border border-[#393B42]"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-mono text-[#A5A6AC] block uppercase tracking-wider">
                    Burmester 3D Surround
                  </span>
                  <h4 className="text-xs font-bold text-[#F5F5F5] truncate">
                    Drip Harder · Track 04
                  </h4>
                  <p className="text-[11px] text-[#A5A6AC] truncate">
                    Lil Baby Feat. Gunna
                  </p>
                </div>
              </div>

              {/* Scrubber slider */}
              <div className="mt-4 space-y-1">
                <input
                  type="range"
                  min="0"
                  max="222"
                  value={musicProgress}
                  onChange={(e) => setMusicProgress(Number(e.target.value))}
                  className="w-full h-1 bg-[#292B32] rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#A5A6AC]">
                  <span>{formatTime(musicProgress)}</span>
                  <span>3:42</span>
                </div>
              </div>

              {/* Player buttons */}
              <div className="flex items-center justify-between mt-3 px-2">
                <button 
                  onClick={() => setMusicProgress(0)}
                  className="text-[#A5A6AC] hover:text-[#F5F5F5] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setMusicProgress(Math.max(0, musicProgress - 15))}
                  className="text-[#A5A6AC] hover:text-[#F5F5F5] transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                  className="w-9 h-9 rounded-full bg-[#C7F36B] hover:bg-[#b8eb55] text-black flex items-center justify-center shadow-lime-glow transition-transform hover:scale-105 active:scale-95"
                >
                  {isPlayingMusic ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black ml-0.5" />}
                </button>
                <button 
                  onClick={() => setMusicProgress(Math.min(222, musicProgress + 15))}
                  className="text-[#A5A6AC] hover:text-[#F5F5F5] transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => alert("Burmester 3D High-End Acoustic Profile: Studio Mode Active")}
                  className="text-[#A5A6AC] hover:text-[#C7F36B] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* COMPACT INFORMATION CARDS (Required by Prompt: Next Service, Insurance Expiry, Last Oil Change, Total Expenses) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Next Service */}
        <div 
          onClick={() => onNavigateTab('maintenance')}
          className="glass-card p-5 rounded-3xl cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A5A6AC]">
              Next Service
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#202126] group-hover:bg-[#C7F36B]/20 group-hover:text-[#C7F36B] text-[#A5A6AC] flex items-center justify-center transition-all border border-[#393B42]">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono text-2xl font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
              {activeCar.nextServiceDate || 'Dec 15, 2026'}
            </span>
            <div className="flex items-center justify-between text-xs text-[#A5A6AC] mt-1 font-mono">
              <span>Interval: {activeCar.nextServiceKm ? `${activeCar.nextServiceKm.toLocaleString()} km` : '12,000 km'}</span>
              <span className="text-[#C7F36B] font-semibold">In 24 Days</span>
            </div>
          </div>
          <div className="w-full bg-[#202126] h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-[#C7F36B] h-full w-[80%] rounded-full" />
          </div>
        </div>

        {/* Card 2: Insurance Expiry */}
        <div 
          onClick={() => onNavigateTab('documents')}
          className="glass-card p-5 rounded-3xl cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A5A6AC]">
              Insurance Expiry
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#202126] group-hover:bg-[#C7F36B]/20 group-hover:text-[#C7F36B] text-[#A5A6AC] flex items-center justify-center transition-all border border-[#393B42]">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono text-2xl font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
              {activeCar.insuranceExpiry || 'Apr 20, 2027'}
            </span>
            <div className="flex items-center justify-between text-xs text-[#A5A6AC] mt-1 font-mono">
              <span>Allianz Comprehensive</span>
              <span className="text-[#C7F36B] font-semibold">Valid</span>
            </div>
          </div>
          <div className="w-full bg-[#202126] h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-[#38bdf8] h-full w-[90%] rounded-full" />
          </div>
        </div>

        {/* Card 3: Last Oil Change */}
        <div 
          onClick={() => onNavigateTab('maintenance')}
          className="glass-card p-5 rounded-3xl cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A5A6AC]">
              Last Oil Change
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#202126] group-hover:bg-[#C7F36B]/20 group-hover:text-[#C7F36B] text-[#A5A6AC] flex items-center justify-center transition-all border border-[#393B42]">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono text-2xl font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
              {activeCar.lastOilChangeKm ? `${activeCar.lastOilChangeKm.toLocaleString()} km` : '5,200 km'}
            </span>
            <div className="flex items-center justify-between text-xs text-[#A5A6AC] mt-1 font-mono">
              <span>Mobil 1 0W-40 Synthetic</span>
              <span className="text-[#C7F36B] font-semibold">3,220 km ago</span>
            </div>
          </div>
          <div className="w-full bg-[#202126] h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-[#f59e0b] h-full w-[65%] rounded-full" />
          </div>
        </div>

        {/* Card 4: Total Maintenance Expenses */}
        <div 
          onClick={() => onNavigateTab('analytics')}
          className="glass-card p-5 rounded-3xl cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A5A6AC]">
              Total Expenses
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#202126] group-hover:bg-[#C7F36B]/20 group-hover:text-[#C7F36B] text-[#A5A6AC] flex items-center justify-center transition-all border border-[#393B42]">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono text-2xl font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
              ${(activeCar.totalExpenses || 4280).toLocaleString()}
            </span>
            <div className="flex items-center justify-between text-xs text-[#A5A6AC] mt-1 font-mono">
              <span>Year 2026 Total</span>
              <span className="text-[#C7F36B] font-semibold">9 Invoices</span>
            </div>
          </div>
          <div className="w-full bg-[#202126] h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-[#C7F36B] h-full w-[72%] rounded-full" />
          </div>
        </div>

      </div>

    </div>
  );
}

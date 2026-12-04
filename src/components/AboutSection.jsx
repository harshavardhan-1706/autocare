import React from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  Lock, 
  Award, 
  Zap, 
  RotateCcw,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function AboutSection({ onResetAllData, onNavigateTab }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-in fade-in duration-500">
      
      {/* Brand Hero */}
      <div className="relative rounded-4xl bg-gradient-to-r from-[#17191D] via-[#24262C] to-[#17191D] border border-[#393B42] p-8 sm:p-14 overflow-hidden shadow-cockpit">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C7F36B]/15 border border-[#C7F36B]/30 text-xs font-mono font-bold text-[#C7F36B] uppercase">
            <span>Engineering Manifesto · AutoCare 911</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight leading-tight">
            The Digital Cockpit For <br />
            <span className="gradient-lime-text">Discerning Drivers.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#A5A6AC] leading-relaxed">
            AutoCare 911 was conceived from a single automotive obsession: ordinary car maintenance apps look like generic spreadsheet databases from 2008. We believed hypercars and luxury automobiles deserve an interface inspired by precision aircraft cockpits, Nürburgring telemetry telemetry hubs, and bespoke German engineering.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigateTab('cockpit')}
              className="px-6 py-3 rounded-2xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider shadow-lime-glow flex items-center space-x-2"
            >
              <span>Experience Cockpit 911</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Ambient background glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#C7F36B]/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      {/* CORE PILLARS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-card p-6 rounded-3xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#202126] border border-[#393B42] text-[#C7F36B] flex items-center justify-center shadow-lime-glow">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#F5F5F5]">100% Zero-Cloud Privacy</h3>
          <p className="text-xs text-[#A5A6AC] leading-relaxed">
            Your vehicle VINs, service receipts, documents, and driving telemetry never touch an external third-party server. All data resides securely in your local browser storage.
          </p>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#202126] border border-[#393B42] text-[#38bdf8] flex items-center justify-center shadow-panel">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#F5F5F5]">Sub-Millisecond Telemetry</h3>
          <p className="text-xs text-[#A5A6AC] leading-relaxed">
            Engineered with lightweight React, pure SVG gauge rendering, and hardware-accelerated CSS animations for buttery 60 FPS performance.
          </p>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#202126] border border-[#393B42] text-[#f59e0b] flex items-center justify-center shadow-panel">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#F5F5F5]">OEM Factory Standards</h3>
          <p className="text-xs text-[#A5A6AC] leading-relaxed">
            Service schedules, oil viscosity ratings, PCCB brake tolerances, and TPMS calibrations calibrated according to official factory workshop manuals.
          </p>
        </div>

      </div>

      {/* SYSTEM CONTROLS & RESET */}
      <div className="glass-card p-8 rounded-4xl border border-[#393B42] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-[#F5F5F5]">Restore Factory Demo Configuration</h3>
          <p className="text-xs text-[#A5A6AC]">
            Reset all garage vehicles, service records, and expenses back to the pristine 911 GT3 RS defaults.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm("Restore default showroom garage data and telemetry?")) {
              onResetAllData();
            }
          }}
          className="px-5 py-2.5 rounded-xl bg-[#202126] hover:bg-rose-950/40 text-[#A5A6AC] hover:text-rose-400 border border-[#393B42] hover:border-rose-500/50 font-mono text-xs font-bold transition-all flex items-center space-x-2 self-start sm:self-auto"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Demo Fleet</span>
        </button>
      </div>

    </div>
  );
}

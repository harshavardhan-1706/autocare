import React from 'react';
import { ShieldCheck, Heart, Sparkles, Terminal } from 'lucide-react';

export default function Footer({ onNavigateTab }) {
  return (
    <footer className="w-full bg-[#17191D] border-t border-[#393B42] mt-20 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#393B42]/50">
          
          {/* Logo & Tagline */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#202126] border border-[#393B42] flex items-center justify-center font-mono font-black text-sm text-[#C7F36B]">
              911
            </div>
            <div>
              <div className="font-bold text-sm text-[#F5F5F5] tracking-tight">AutoCare 911</div>
              <div className="text-[11px] text-[#A5A6AC]">Smart Luxury Car Maintenance Manager</div>
            </div>
          </div>

          {/* Quick Tab Links */}
          <div className="flex flex-wrap items-center gap-6 font-semibold text-[#A5A6AC]">
            <button onClick={() => onNavigateTab('landing')} className="hover:text-[#C7F36B] transition-colors">Home</button>
            <button onClick={() => onNavigateTab('cockpit')} className="hover:text-[#C7F36B] transition-colors">Cockpit 911</button>
            <button onClick={() => onNavigateTab('garage')} className="hover:text-[#C7F36B] transition-colors">My Garage</button>
            <button onClick={() => onNavigateTab('maintenance')} className="hover:text-[#C7F36B] transition-colors">Maintenance</button>
            <button onClick={() => onNavigateTab('documents')} className="hover:text-[#C7F36B] transition-colors">Documents</button>
            <button onClick={() => onNavigateTab('analytics')} className="hover:text-[#C7F36B] transition-colors">Analytics</button>
            <button onClick={() => onNavigateTab('about')} className="hover:text-[#C7F36B] transition-colors">About</button>
          </div>

          {/* Luxury Lime Palette Indicator */}
          <div className="flex items-center space-x-2 text-[10px] font-mono text-[#A5A6AC] bg-[#202126] px-3 py-1.5 rounded-xl border border-[#393B42]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C7F36B] shadow-lime-glow" />
            <span>ACCENT LIME: #C7F36B</span>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-[#A5A6AC] text-[11px] font-mono gap-4">
          <div>
            © {new Date().getFullYear()} AutoCare 911. Engineered with precision for automotive connoisseurs.
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
            <span>Telemetry Engine Active · 100% LocalStorage</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

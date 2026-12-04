import React from 'react';
import { 
  ArrowRight, 
  Shield, 
  Wrench, 
  FileCheck, 
  LineChart, 
  Sparkles, 
  CheckCircle, 
  ChevronRight,
  Zap,
  Gauge,
  Award
} from 'lucide-react';

export default function LandingHero({ onGetStarted, onExploreFeatures, onNavigateTab }) {
  return (
    <div className="relative overflow-hidden w-full">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-8 pb-20 px-4 sm:px-6 lg:px-8">
        
        {/* Background Image with Cinematic Luxury Dark Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=85"
            alt="Luxury supercar showroom atmosphere"
            className="w-full h-full object-cover object-center scale-105 transform motion-safe:animate-pulse duration-[10000ms]"
          />
          {/* Multi-layered dark gradients for showroom depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#202126] via-[#202126]/85 to-[#17191D]/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17191D] via-[#202126]/60 to-[#17191D]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#202126_80%)]" />
        </div>

        {/* Ambient Lime Spotlight */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#C7F36B]/10 blur-[130px] pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          
          {/* Top Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#17191D]/90 border border-[#393B42] backdrop-blur-md shadow-panel animate-in fade-in slide-in-from-top-4 duration-700">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B] animate-ping" />
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#C7F36B]">
              AutoCare 911 · Next-Gen Automotive Telemetry
            </span>
          </div>

          {/* Main Heading (Required by Prompt) */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F5F5F5] max-w-4xl mx-auto leading-[1.08]">
            Your Car Deserves <br />
            <span className="gradient-lime-text font-black">Better Care.</span>
          </h1>

          {/* Subtitle (Required by Prompt) */}
          <p className="text-base sm:text-xl lg:text-2xl text-[#A5A6AC] max-w-2xl mx-auto font-normal leading-relaxed">
            Every service, every reminder, every detail. <br className="hidden sm:inline" />
            All in one place.
          </p>

          {/* Action Buttons (Required by Prompt) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            
            {/* Get Started button in lime green */}
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-sm uppercase tracking-wider transition-all duration-300 shadow-lime-glow hover:scale-105 active:scale-95 flex items-center justify-center space-x-3 group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Explore Features button */}
            <button
              onClick={onExploreFeatures}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#292B32]/90 hover:bg-[#292B32] text-[#F5F5F5] hover:text-white font-bold text-sm tracking-wide border border-[#393B42] hover:border-[#C7F36B]/50 transition-all duration-300 backdrop-blur-md flex items-center justify-center space-x-2 shadow-panel"
            >
              <span>Explore Features</span>
              <ChevronRight className="w-4 h-4 text-[#A5A6AC]" />
            </button>

          </div>

          {/* Key Metric Highlights */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-[#393B42]/50">
            <div className="p-3 text-center">
              <div className="font-mono text-2xl sm:text-3xl font-black text-[#F5F5F5]">100%</div>
              <div className="text-[11px] font-mono text-[#A5A6AC] uppercase tracking-wider mt-0.5">Local Persistence</div>
            </div>
            <div className="p-3 text-center">
              <div className="font-mono text-2xl sm:text-3xl font-black text-[#C7F36B]">99.8%</div>
              <div className="text-[11px] font-mono text-[#A5A6AC] uppercase tracking-wider mt-0.5">Telemetry Precision</div>
            </div>
            <div className="p-3 text-center">
              <div className="font-mono text-2xl sm:text-3xl font-black text-[#F5F5F5]">12,400+</div>
              <div className="text-[11px] font-mono text-[#A5A6AC] uppercase tracking-wider mt-0.5">Supercars Logged</div>
            </div>
            <div className="p-3 text-center">
              <div className="font-mono text-2xl sm:text-3xl font-black text-[#C7F36B]">$2.4M+</div>
              <div className="text-[11px] font-mono text-[#A5A6AC] uppercase tracking-wider mt-0.5">Maintenance Saved</div>
            </div>
          </div>

        </div>

      </section>

      {/* FEATURE SPOTLIGHTS (Features Section) */}
      <section id="features-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#393B42]/60">
        
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C7F36B] bg-[#C7F36B]/10 px-3 py-1 rounded-full border border-[#C7F36B]/30">
            Architected for Perfection
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F5F5] tracking-tight">
            Sophisticated Automotive Management
          </h2>
          <p className="text-sm sm:text-base text-[#A5A6AC] max-w-xl mx-auto">
            Designed for high-performance drivers who demand the precision of a factory pit crew in their pocket.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1: Cockpit Telemetry */}
          <div 
            onClick={() => onNavigateTab('cockpit')}
            className="glass-card p-6 rounded-3xl cursor-pointer group hover:border-[#C7F36B]/50 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#202126] border border-[#393B42] group-hover:border-[#C7F36B] flex items-center justify-center text-[#C7F36B] mb-5 shadow-lime-glow transition-all">
              <Gauge className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
              Cockpit 911 Telemetry
            </h3>
            <p className="text-xs sm:text-sm text-[#A5A6AC] mt-2 leading-relaxed">
              Real-time twin digital gauges, 3D radar ring vehicle showcase, live tire pressure TPMS monitoring, and Burmester media controls.
            </p>
            <div className="mt-4 flex items-center text-xs font-mono text-[#C7F36B] space-x-1 group-hover:translate-x-1 transition-transform">
              <span>Launch Cockpit</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 2: Predictive Maintenance */}
          <div 
            onClick={() => onNavigateTab('maintenance')}
            className="glass-card p-6 rounded-3xl cursor-pointer group hover:border-[#C7F36B]/50 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#202126] border border-[#393B42] group-hover:border-[#C7F36B] flex items-center justify-center text-[#C7F36B] mb-5 shadow-lime-glow transition-all">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
              Predictive Service Tracker
            </h3>
            <p className="text-xs sm:text-sm text-[#A5A6AC] mt-2 leading-relaxed">
              Track oil degradation, carbon-ceramic brake pad wear, tire tread depth, and 800V battery cell health with automated countdowns.
            </p>
            <div className="mt-4 flex items-center text-xs font-mono text-[#C7F36B] space-x-1 group-hover:translate-x-1 transition-transform">
              <span>View Service Suite</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 3: Smart Document Vault */}
          <div 
            onClick={() => onNavigateTab('documents')}
            className="glass-card p-6 rounded-3xl cursor-pointer group hover:border-[#C7F36B]/50 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#202126] border border-[#393B42] group-hover:border-[#C7F36B] flex items-center justify-center text-[#C7F36B] mb-5 shadow-lime-glow transition-all">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
              Encrypted Document Vault
            </h3>
            <p className="text-xs sm:text-sm text-[#A5A6AC] mt-2 leading-relaxed">
              Never miss a renewal. Instant access to RC certificates, insurance policies, PUC emissions, and manufacturer warranty contracts.
            </p>
            <div className="mt-4 flex items-center text-xs font-mono text-[#C7F36B] space-x-1 group-hover:translate-x-1 transition-transform">
              <span>Access Documents</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>

      </section>

      {/* LUXURY SHOWROOM FLEET PREVIEW */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-4xl bg-gradient-to-r from-[#17191D] via-[#24262C] to-[#17191D] border border-[#393B42] p-8 sm:p-12 shadow-cockpit flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-mono font-bold text-[#C7F36B] uppercase tracking-wider">
              Supercar Fleet Command
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]">
              Switch Between Your 911, Taycan, AMG and Range Rover in 1 Click.
            </h2>
            <p className="text-xs sm:text-sm text-[#A5A6AC] leading-relaxed">
              Manage your entire personal stable. Each car maintains its own live telemetrics, service history, documentation, and expense ledger with zero cloud dependencies.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigateTab('garage')}
                className="px-6 py-3 rounded-xl bg-[#C7F36B] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#b8eb55] shadow-lime-glow transition-all"
              >
                Open My Garage Fleet
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80"
              alt="Porsche 911 GT3 RS in Python Green"
              className="max-h-[220px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] rounded-2xl"
            />
          </div>
        </div>
      </section>

    </div>
  );
}

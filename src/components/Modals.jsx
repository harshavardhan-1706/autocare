import React, { useState } from 'react';
import { 
  X, 
  Car, 
  Wrench, 
  DollarSign, 
  FileText, 
  Check, 
  Upload, 
  Calendar, 
  Fuel, 
  Gauge, 
  ShieldCheck, 
  Sparkles,
  Info
} from 'lucide-react';

/* =========================================================================
   1. ADD VEHICLE MODAL
   ========================================================================= */
export function AddVehicleModal({ isOpen, onClose, onAddVehicle }) {
  const [formData, setFormData] = useState({
    brand: 'Porsche',
    model: '911 Turbo S (992)',
    variant: '3.8L Twin-Turbo Flat-6 · 650 HP',
    plate: 'M-911-PRO',
    year: 2024,
    fuelType: 'Petrol (98 Octane)',
    currentMileage: 4200,
    colorHex: '#C7F36B',
    power: '650 HP',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80',
    nextServiceDate: '2027-01-15'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCar = {
      ...formData,
      id: `veh-${Date.now()}`,
      healthScore: 99,
      status: 'Optimal',
      batteryHealth: 98,
      fuelLevel: 85,
      totalExpenses: 0,
      telemetry: {
        speed: 90,
        oilLifePercent: 95,
        brakePadsFront: 96,
        brakePadsRear: 94,
        tirePressureFL: 33,
        tirePressureFR: 33,
        tirePressureRL: 35,
        tirePressureRR: 35,
        treadDepthMM: 7.5,
        batteryVolts: "14.0V"
      }
    };
    onAddVehicle(newCar);
    onClose();
  };

  const sampleImages = [
    { label: '911 Green', url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80' },
    { label: '911 Black', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Taycan EV', url: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80' },
    { label: 'AMG GT', url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Luxury SUV', url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#17191D] border border-[#393B42] rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-cockpit max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between pb-3 border-b border-[#393B42]">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#F5F5F5]">Add Vehicle to Garage</h3>
              <p className="text-[11px] text-[#A5A6AC]">Register new automotive telemetry profile</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#A5A6AC] hover:text-[#F5F5F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Make / Brand</label>
              <input
                type="text"
                value={formData.brand}
                onChange={e => setFormData({ ...formData, brand: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Model Name</label>
              <input
                type="text"
                value={formData.model}
                onChange={e => setFormData({ ...formData, model: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Registration Plate</label>
              <input
                type="text"
                value={formData.plate}
                onChange={e => setFormData({ ...formData, plate: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Model Year</label>
              <input
                type="number"
                value={formData.year}
                onChange={e => setFormData({ ...formData, year: Number(e.target.value) })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Fuel / Powertrain</label>
              <select
                value={formData.fuelType}
                onChange={e => setFormData({ ...formData, fuelType: e.target.value })}
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              >
                <option value="Petrol (98 Octane)">Petrol (98 Octane)</option>
                <option value="Electric (BEV)">Electric (BEV)</option>
                <option value="Petrol Hybrid">Petrol Hybrid</option>
                <option value="Diesel Twin-Turbo">Diesel Twin-Turbo</option>
              </select>
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Current Mileage (km)</label>
              <input
                type="number"
                value={formData.currentMileage}
                onChange={e => setFormData({ ...formData, currentMileage: Number(e.target.value) })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          {/* Quick Vehicle Photo Selection */}
          <div>
            <label className="text-[#A5A6AC] block mb-1.5">Showroom Car Photograph</label>
            <div className="grid grid-cols-5 gap-2">
              {sampleImages.map((img, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setFormData({ ...formData, image: img.url })}
                  className={`h-12 rounded-xl overflow-hidden border transition-all ${
                    formData.image === img.url ? 'border-[#C7F36B] scale-105 shadow-lime-glow' : 'border-[#393B42] opacity-60'
                  }`}
                >
                  <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#393B42] flex justify-end space-x-3 font-sans">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#202126] text-xs font-semibold text-[#A5A6AC] hover:text-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider shadow-lime-glow"
            >
              Save to Garage
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

/* =========================================================================
   2. LOG SERVICE MODAL
   ========================================================================= */
export function LogServiceModal({ isOpen, onClose, activeCar, onAddMaintenance }) {
  const [formData, setFormData] = useState({
    title: 'Mobil 1 0W-40 Synthetic Oil & Filter Service',
    type: 'Oil Service',
    dueDate: '2026-12-20',
    dueKm: 12000,
    priority: 'Normal',
    estimatedCost: 650,
    center: 'Porsche Center Stuttgart',
    notes: 'OEM filter ring, Mobil 1 ESP X3 0W-40 synthetic, diagnostic inspection.'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      ...formData,
      id: `maint-${Date.now()}`,
      vehicleId: activeCar.id,
      status: 'Upcoming'
    };
    onAddMaintenance(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#17191D] border border-[#393B42] rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-cockpit max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between pb-3 border-b border-[#393B42]">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#F5F5F5]">Schedule Service / Maintenance</h3>
              <p className="text-[11px] text-[#A5A6AC]">For {activeCar.brand} {activeCar.model} ({activeCar.plate})</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#A5A6AC] hover:text-[#F5F5F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
          <div>
            <label className="text-[#A5A6AC] block mb-1">Service Task Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Category</label>
              <select
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              >
                <option value="Oil Service">Oil Service</option>
                <option value="Brakes">Brakes Inspection / Fluid</option>
                <option value="Tyres">Tyre Replacement / Balancing</option>
                <option value="Battery & EV">Battery & Electrical</option>
                <option value="Scheduled Service">Factory Minor/Major Service</option>
              </select>
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Priority</label>
              <select
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              >
                <option value="Normal">Normal</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Due Date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Estimated Cost ($)</label>
              <input
                type="number"
                value={formData.estimatedCost}
                onChange={e => setFormData({ ...formData, estimatedCost: Number(e.target.value) })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[#A5A6AC] block mb-1">Certified Service Center / Workshop</label>
            <input
              type="text"
              value={formData.center}
              onChange={e => setFormData({ ...formData, center: e.target.value })}
              required
              className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
            />
          </div>

          <div>
            <label className="text-[#A5A6AC] block mb-1">Technical Notes / Specifications</label>
            <textarea
              rows="2"
              value={formData.notes}
              onChange={e => setFormData({ ...formData, notes: e.target.value })}
              className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
            />
          </div>

          <div className="pt-3 border-t border-[#393B42] flex justify-end space-x-3 font-sans">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#202126] text-xs font-semibold text-[#A5A6AC] hover:text-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider shadow-lime-glow"
            >
              Log Intervention
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

/* =========================================================================
   3. ADD EXPENSE MODAL
   ========================================================================= */
export function AddExpenseModal({ isOpen, onClose, activeCar, onAddExpense }) {
  const [formData, setFormData] = useState({
    title: 'Aral 102 Octane Racing Fuel',
    category: 'Fuel',
    amount: 145.00,
    date: new Date().toISOString().split('T')[0],
    vendor: 'Aral Autobahn Station',
    odometer: (activeCar?.currentMileage || 8420) + 120,
    notes: 'Full tank premium fill'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExp = {
      ...formData,
      id: `exp-${Date.now()}`,
      vehicleId: activeCar.id
    };
    onAddExpense(newExp);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#17191D] border border-[#393B42] rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-cockpit">
        
        <div className="flex items-center justify-between pb-3 border-b border-[#393B42]">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#F5F5F5]">Log Automotive Expense</h3>
              <p className="text-[11px] text-[#A5A6AC]">For {activeCar.brand} {activeCar.model}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#A5A6AC] hover:text-[#F5F5F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
          <div>
            <label className="text-[#A5A6AC] block mb-1">Expense Description</label>
            <input
              type="text"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              >
                <option value="Fuel">Fuel & Charging</option>
                <option value="Service">Scheduled Service</option>
                <option value="Repairs & Parts">Repairs & Parts</option>
                <option value="Tyres">Tyres & Alignment</option>
                <option value="Insurance">Insurance & Fees</option>
                <option value="Detailing">Detailing & PPF</option>
              </select>
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Amount ($)</label>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Odometer (km)</label>
              <input
                type="number"
                value={formData.odometer}
                onChange={e => setFormData({ ...formData, odometer: Number(e.target.value) })}
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[#A5A6AC] block mb-1">Vendor / Fuel Station</label>
            <input
              type="text"
              value={formData.vendor}
              onChange={e => setFormData({ ...formData, vendor: e.target.value })}
              className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
            />
          </div>

          <div className="pt-3 border-t border-[#393B42] flex justify-end space-x-3 font-sans">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#202126] text-xs font-semibold text-[#A5A6AC] hover:text-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider shadow-lime-glow"
            >
              Record Expense
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

/* =========================================================================
   4. UPLOAD DOCUMENT MODAL
   ========================================================================= */
export function UploadDocModal({ isOpen, onClose, activeCar, onAddDocument }) {
  const [formData, setFormData] = useState({
    name: 'TÜV Annual Roadworthiness Certificate',
    category: 'Fitness Certificate',
    docNumber: 'TUV-2026-9921',
    issuedBy: 'TÜV Rheinland Inspectorate',
    expiryDate: '2028-11-15',
    notes: 'Full vehicle mechanical and emissions road clearance.'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDoc = {
      ...formData,
      id: `doc-${Date.now()}`,
      vehicleId: activeCar.id,
      fileSize: '3.2 MB',
      fileType: 'PDF'
    };
    onAddDocument(newDoc);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#17191D] border border-[#393B42] rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-cockpit">
        
        <div className="flex items-center justify-between pb-3 border-b border-[#393B42]">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#F5F5F5]">Upload Vehicle Document</h3>
              <p className="text-[11px] text-[#A5A6AC]">Store encrypted certificate in vault</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#A5A6AC] hover:text-[#F5F5F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
          <div>
            <label className="text-[#A5A6AC] block mb-1">Document Title</label>
            <input
              type="text"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              >
                <option value="RC Certificate">RC Certificate</option>
                <option value="Insurance">Insurance Policy</option>
                <option value="PUC Certificate">PUC Certificate</option>
                <option value="Fitness Certificate">Fitness Certificate</option>
                <option value="Warranty">Warranty & Contract</option>
              </select>
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Document Number / Ref</label>
              <input
                type="text"
                value={formData.docNumber}
                onChange={e => setFormData({ ...formData, docNumber: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#A5A6AC] block mb-1">Issuing Authority</label>
              <input
                type="text"
                value={formData.issuedBy}
                onChange={e => setFormData({ ...formData, issuedBy: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
            <div>
              <label className="text-[#A5A6AC] block mb-1">Expiry Date</label>
              <input
                type="date"
                value={formData.expiryDate}
                onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
                required
                className="w-full bg-[#202126] border border-[#393B42] rounded-xl px-3 py-2 text-[#F5F5F5] focus:border-[#C7F36B] outline-none"
              />
            </div>
          </div>

          {/* Fake file upload dropzone */}
          <div className="p-4 border-2 border-dashed border-[#393B42] hover:border-[#C7F36B] rounded-2xl bg-[#202126]/60 text-center cursor-pointer transition-colors">
            <Upload className="w-6 h-6 text-[#C7F36B] mx-auto mb-1" />
            <span className="text-xs text-[#F5F5F5] font-semibold block">Click to simulate PDF attachment</span>
            <span className="text-[10px] text-[#A5A6AC]">PDF, JPG, PNG up to 25MB</span>
          </div>

          <div className="pt-3 border-t border-[#393B42] flex justify-end space-x-3 font-sans">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#202126] text-xs font-semibold text-[#A5A6AC] hover:text-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider shadow-lime-glow"
            >
              Upload to Vault
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

/* =========================================================================
   5. VEHICLE DETAILS MODAL
   ========================================================================= */
export function VehicleDetailsModal({ isOpen, onClose, vehicle }) {
  if (!isOpen || !vehicle) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#17191D] border border-[#393B42] rounded-4xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-cockpit max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between pb-4 border-b border-[#393B42]">
          <div>
            <span className="text-[10px] font-mono text-[#C7F36B] uppercase font-bold tracking-wider">
              Precision Factory Telemetry
            </span>
            <h2 className="text-2xl font-extrabold text-[#F5F5F5]">
              {vehicle.brand} {vehicle.model}
            </h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Vehicle Image */}
        <div className="relative rounded-3xl bg-[#121417] p-4 border border-[#393B42] overflow-hidden flex items-center justify-center">
          <img
            src={vehicle.image}
            alt={vehicle.model}
            className="w-full max-h-[220px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]"
          />
          <div className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-[#17191D]/90 backdrop-blur-md border border-[#393B42] text-[10px] font-mono text-[#C7F36B]">
            HEALTH: {vehicle.healthScore}%
          </div>
        </div>

        {/* Specifications Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3 rounded-2xl bg-[#202126] border border-[#393B42]">
            <span className="text-[10px] text-[#A5A6AC] block">License Plate</span>
            <span className="font-bold text-[#F5F5F5]">{vehicle.plate}</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#202126] border border-[#393B42]">
            <span className="text-[10px] text-[#A5A6AC] block">Odometer</span>
            <span className="font-bold text-[#C7F36B]">{(vehicle.currentMileage || 0).toLocaleString()} km</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#202126] border border-[#393B42]">
            <span className="text-[10px] text-[#A5A6AC] block">Powertrain</span>
            <span className="font-bold text-[#F5F5F5]">{vehicle.fuelType}</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#202126] border border-[#393B42]">
            <span className="text-[10px] text-[#A5A6AC] block">Power Output</span>
            <span className="font-bold text-[#F5F5F5]">{vehicle.power || '525 HP'}</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#202126] border border-[#393B42]">
            <span className="text-[10px] text-[#A5A6AC] block">Acceleration</span>
            <span className="font-bold text-[#F5F5F5]">{vehicle.acceleration || '3.2s (0-100)'}</span>
          </div>
          <div className="p-3 rounded-2xl bg-[#202126] border border-[#393B42]">
            <span className="text-[10px] text-[#A5A6AC] block">Top Speed</span>
            <span className="font-bold text-[#F5F5F5]">{vehicle.topSpeed || '296 km/h'}</span>
          </div>
        </div>

        {/* Telemetry sensor breakdown */}
        <div className="p-4 rounded-2xl bg-[#202126] border border-[#393B42] space-y-2 text-xs font-mono">
          <div className="text-[10px] uppercase text-[#A5A6AC] font-bold">Chassis Diagnostics</div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div>VIN: <span className="text-[#F5F5F5]">{vehicle.vin || 'WP0AF2A91RS192842'}</span></div>
            <div>Gearbox: <span className="text-[#F5F5F5]">{vehicle.gearbox || '7-speed PDK'}</span></div>
            <div>Oil Viscosity: <span className="text-[#C7F36B]">0W-40 Synthetic (Nominal)</span></div>
            <div>Coolant: <span className="text-[#C7F36B]">90°C Optimal</span></div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider shadow-lime-glow"
          >
            Close Telemetry Sheet
          </button>
        </div>

      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Storage } from './data/storage';
import Navbar from './components/Navbar';
import LandingHero from './components/LandingHero';
import CockpitDashboard from './components/CockpitDashboard';
import GarageSection from './components/GarageSection';
import MaintenanceSection from './components/MaintenanceSection';
import DocumentManagement from './components/DocumentManagement';
import ExpenseAnalytics from './components/ExpenseAnalytics';
import MobileCompanionModal from './components/MobileCompanionModal';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import { 
  AddVehicleModal, 
  LogServiceModal, 
  AddExpenseModal, 
  UploadDocModal, 
  VehicleDetailsModal 
} from './components/Modals';

export default function App() {
  // Navigation tab state ('landing' | 'cockpit' | 'garage' | 'maintenance' | 'documents' | 'analytics' | 'about')
  const [currentTab, setCurrentTab] = useState('landing');

  // Persistent data state
  const [vehicles, setVehicles] = useState(() => Storage.getVehicles());
  const [activeCarId, setActiveCarId] = useState(() => Storage.getActiveCarId());
  const [maintenanceItems, setMaintenanceItems] = useState(() => Storage.getMaintenance());
  const [documents, setDocuments] = useState(() => Storage.getDocuments());
  const [expenses, setExpenses] = useState(() => Storage.getExpenses());
  const [cabinSettings, setCabinSettings] = useState(() => Storage.getCabinSettings());

  // Modal visibility states
  const [addVehicleOpen, setAddVehicleOpen] = useState(false);
  const [logServiceOpen, setLogServiceOpen] = useState(false);
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);
  const [uploadDocOpen, setUploadDocOpen] = useState(false);
  const [selectedVehicleForDetails, setSelectedVehicleForDetails] = useState(null);
  const [mobileCompanionOpen, setMobileCompanionOpen] = useState(false);

  // Sound simulation toggle
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Find active car or fallback to first
  const activeCar = vehicles.find(v => v.id === activeCarId) || vehicles[0] || {};

  // Active car switcher
  const handleSelectCar = (id) => {
    setActiveCarId(id);
    Storage.setActiveCarId(id);
    const selected = vehicles.find(v => v.id === id);
    if (selected) {
      showToast(`Switched active cockpit to ${selected.brand} ${selected.model}`);
    }
  };

  // Vehicle CRUD
  const handleAddVehicle = (newCar) => {
    const updated = Storage.addVehicle(newCar);
    setVehicles(updated);
    setActiveCarId(newCar.id);
    Storage.setActiveCarId(newCar.id);
    showToast(`Added ${newCar.brand} ${newCar.model} to garage stable`);
  };

  const handleDeleteVehicle = (id) => {
    if (vehicles.length <= 1) {
      alert("At least one vehicle must remain in the garage.");
      return;
    }
    const updated = Storage.deleteVehicle(id);
    setVehicles(updated);
    if (activeCarId === id) {
      const nextId = updated[0]?.id;
      setActiveCarId(nextId);
      Storage.setActiveCarId(nextId);
    }
    showToast("Vehicle removed from garage");
  };

  // Maintenance CRUD
  const handleAddMaintenance = (newItem) => {
    const updated = Storage.addMaintenance(newItem);
    setMaintenanceItems(updated);
    showToast(`Service scheduled: ${newItem.title}`);
  };

  const handleMarkCompleted = (id) => {
    const updated = Storage.updateMaintenance(id, { 
      status: 'Completed',
      dueDate: new Date().toISOString().split('T')[0]
    });
    setMaintenanceItems(updated);
    showToast("Service marked as completed & certified");
  };

  const handleDeleteMaintenance = (id) => {
    const updated = Storage.deleteMaintenance(id);
    setMaintenanceItems(updated);
    showToast("Maintenance task removed");
  };

  // Documents CRUD
  const handleAddDocument = (newDoc) => {
    const updated = Storage.addDocument(newDoc);
    setDocuments(updated);
    showToast(`Encrypted document saved: ${newDoc.name}`);
  };

  const handleDeleteDocument = (id) => {
    const updated = Storage.deleteDocument(id);
    setDocuments(updated);
    showToast("Document deleted from vault");
  };

  // Expenses CRUD
  const handleAddExpense = (newExp) => {
    const updated = Storage.addExpense(newExp);
    setExpenses(updated);
    // Also update vehicle totalExpenses
    const carExpTotal = updated
      .filter(e => e.vehicleId === activeCarId)
      .reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    Storage.updateVehicle(activeCarId, { totalExpenses: carExpTotal });
    setVehicles(Storage.getVehicles());
    showToast(`Recorded expense: $${newExp.amount}`);
  };

  const handleDeleteExpense = (id) => {
    const updated = Storage.deleteExpense(id);
    setExpenses(updated);
    showToast("Expense receipt deleted");
  };

  // Cabin settings update
  const handleUpdateCabinSettings = (newSettings) => {
    const merged = { ...cabinSettings, ...newSettings };
    setCabinSettings(merged);
    Storage.saveCabinSettings(merged);
  };

  // Factory reset
  const handleResetAllData = () => {
    Storage.resetAll();
    setVehicles(Storage.getVehicles());
    setActiveCarId(Storage.getActiveCarId());
    setMaintenanceItems(Storage.getMaintenance());
    setDocuments(Storage.getDocuments());
    setExpenses(Storage.getExpenses());
    setCabinSettings(Storage.getCabinSettings());
    showToast("Factory demo data restored");
  };

  return (
    <div className="min-h-screen bg-[#202126] text-[#F5F5F5] flex flex-col font-sans selection:bg-[#C7F36B] selection:text-black">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-[#17191D] border border-[#C7F36B]/60 text-[#F5F5F5] px-4 py-3 rounded-2xl shadow-lime-glow flex items-center space-x-3 animate-in slide-in-from-top-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C7F36B] animate-ping" />
          <span className="text-xs font-mono font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Main Top Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        activeCar={activeCar}
        vehicles={vehicles}
        onSelectCar={handleSelectCar}
        onOpenMobileCompanion={() => setMobileCompanionOpen(true)}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onResetData={handleResetAllData}
      />

      {/* Dynamic View Body based on Current Tab */}
      <main className="flex-1">
        {currentTab === 'landing' && (
          <LandingHero
            onGetStarted={() => {
              setCurrentTab('cockpit');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onExploreFeatures={() => {
              const el = document.getElementById('features-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onNavigateTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'cockpit' && (
          <CockpitDashboard
            activeCar={activeCar}
            vehicles={vehicles}
            onSelectCar={handleSelectCar}
            onNavigateTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAddService={() => setLogServiceOpen(true)}
            cabinSettings={cabinSettings}
            onUpdateCabinSettings={handleUpdateCabinSettings}
            soundEnabled={soundEnabled}
          />
        )}

        {currentTab === 'garage' && (
          <GarageSection
            vehicles={vehicles}
            activeCarId={activeCarId}
            onSelectCar={handleSelectCar}
            onOpenAddVehicle={() => setAddVehicleOpen(true)}
            onOpenCarDetails={(car) => setSelectedVehicleForDetails(car)}
            onDeleteCar={handleDeleteVehicle}
            onNavigateTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'maintenance' && (
          <MaintenanceSection
            activeCar={activeCar}
            maintenanceItems={maintenanceItems}
            onOpenLogService={() => setLogServiceOpen(true)}
            onMarkCompleted={handleMarkCompleted}
            onDeleteMaintenance={handleDeleteMaintenance}
          />
        )}

        {currentTab === 'documents' && (
          <DocumentManagement
            activeCar={activeCar}
            documents={documents}
            onOpenUploadDoc={() => setUploadDocOpen(true)}
            onDeleteDocument={handleDeleteDocument}
          />
        )}

        {currentTab === 'analytics' && (
          <ExpenseAnalytics
            activeCar={activeCar}
            expenses={expenses}
            onOpenAddExpense={() => setAddExpenseOpen(true)}
            onDeleteExpense={handleDeleteExpense}
          />
        )}

        {currentTab === 'about' && (
          <AboutSection
            onResetAllData={handleResetAllData}
            onNavigateTab={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigateTab={(tab) => {
        setCurrentTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

      {/* Interactive Modals */}
      <AddVehicleModal
        isOpen={addVehicleOpen}
        onClose={() => setAddVehicleOpen(false)}
        onAddVehicle={handleAddVehicle}
      />

      <LogServiceModal
        isOpen={logServiceOpen}
        onClose={() => setLogServiceOpen(false)}
        activeCar={activeCar}
        onAddMaintenance={handleAddMaintenance}
      />

      <AddExpenseModal
        isOpen={addExpenseOpen}
        onClose={() => setAddExpenseOpen(false)}
        activeCar={activeCar}
        onAddExpense={handleAddExpense}
      />

      <UploadDocModal
        isOpen={uploadDocOpen}
        onClose={() => setUploadDocOpen(false)}
        activeCar={activeCar}
        onAddDocument={handleAddDocument}
      />

      <VehicleDetailsModal
        isOpen={Boolean(selectedVehicleForDetails)}
        onClose={() => setSelectedVehicleForDetails(null)}
        vehicle={selectedVehicleForDetails}
      />

      <MobileCompanionModal
        isOpen={mobileCompanionOpen}
        onClose={() => setMobileCompanionOpen(false)}
        activeCar={activeCar}
        onNavigateTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAddService={() => setLogServiceOpen(true)}
      />

    </div>
  );
}

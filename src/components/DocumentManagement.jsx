import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Calendar, 
  AlertCircle, 
  CheckCircle2, 
  Download, 
  Eye, 
  Trash2, 
  Plus, 
  ShieldCheck, 
  Clock, 
  ExternalLink 
} from 'lucide-react';

export default function DocumentManagement({ 
  activeCar, 
  documents, 
  onOpenUploadDoc, 
  onDeleteDocument 
}) {
  const [selectedDocForPreview, setSelectedDocForPreview] = useState(null);

  // Filter documents for activeCar
  const carDocs = documents.filter(doc => !doc.vehicleId || doc.vehicleId === activeCar.id);

  // Helper to compute days left
  const getDaysLeft = (expiryDateStr) => {
    if (!expiryDateStr) return 999;
    const diff = new Date(expiryDateStr) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-500">
      
      {/* Header and Upload CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#393B42]">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C7F36B]">
              Legal & Compliance Vault
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight mt-1">
            Vehicle Documents
          </h1>
          <p className="text-xs sm:text-sm text-[#A5A6AC] mt-1">
            Secure digital vault for registration titles, insurance policies, and emissions certificates for <span className="text-[#F5F5F5] font-semibold">{activeCar.brand} {activeCar.model}</span>.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenUploadDoc}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lime-glow hover:scale-105 active:scale-95"
          >
            <Upload className="w-4 h-4 stroke-[2.5]" />
            <span>Upload Document</span>
          </button>
        </div>
      </div>

      {/* DOCUMENT EXPIRATION SUMMARY STATUS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-4 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#A5A6AC] uppercase">Vault Status</span>
            <div className="text-sm font-bold text-[#F5F5F5]">100% Compliant & Valid</div>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#202126] text-[#f59e0b] border border-[#393B42] flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#A5A6AC] uppercase">Next Renewal</span>
            <div className="text-sm font-bold text-[#F5F5F5]">PUC Certificate in 54 Days</div>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#202126] text-[#38bdf8] border border-[#393B42] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#A5A6AC] uppercase">Insurance Active</span>
            <div className="text-sm font-bold text-[#F5F5F5]">Agreed Value $265,000</div>
          </div>
        </div>
      </div>

      {/* DOCUMENT CARDS GRID (RC, Insurance, PUC, Fitness, Warranty) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {carDocs.map((doc) => {
          const daysLeft = getDaysLeft(doc.expiryDate);
          const isExpiringSoon = daysLeft <= 60 && daysLeft > 0;
          const isExpired = daysLeft <= 0;

          return (
            <div
              key={doc.id}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between space-y-5 hover:border-[#C7F36B]/60 transition-all duration-300 group"
            >
              {/* Card Header & Status */}
              <div>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#202126] border border-[#393B42] group-hover:border-[#C7F36B] flex items-center justify-center text-[#C7F36B] transition-all shadow-panel">
                    <FileText className="w-6 h-6" />
                  </div>

                  <span className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider ${
                    isExpired 
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                      : isExpiringSoon 
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse' 
                      : 'bg-[#C7F36B]/20 text-[#C7F36B] border border-[#C7F36B]/30'
                  }`}>
                    {isExpired ? 'Expired' : isExpiringSoon ? `${daysLeft}d to Expiry` : 'Active · Valid'}
                  </span>
                </div>

                <div className="mt-4">
                  <span className="text-[10px] font-mono uppercase text-[#A5A6AC] tracking-wider block">
                    {doc.category}
                  </span>
                  <h3 className="text-base font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors mt-0.5">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-[#A5A6AC] mt-1 font-mono">
                    ID: {doc.docNumber}
                  </p>
                </div>
              </div>

              {/* Metadata Box */}
              <div className="space-y-2 bg-[#202126] p-3.5 rounded-2xl border border-[#393B42]">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#A5A6AC]">Issued By:</span>
                  <span className="text-[#F5F5F5] font-semibold">{doc.issuedBy}</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#A5A6AC]">Valid Until:</span>
                  <span className="text-[#C7F36B] font-bold">{doc.expiryDate}</span>
                </div>
                {doc.notes && (
                  <p className="text-[11px] text-[#A5A6AC] pt-1 border-t border-[#393B42]/50">
                    {doc.notes}
                  </p>
                )}
              </div>

              {/* Actions: Preview & Download */}
              <div className="flex items-center justify-between pt-2 border-t border-[#393B42]/50">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedDocForPreview(doc)}
                    className="px-3 py-1.5 rounded-xl bg-[#292B32] hover:bg-[#393B42] text-xs font-semibold text-[#F5F5F5] transition-all flex items-center space-x-1.5"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#C7F36B]" />
                    <span>Preview</span>
                  </button>

                  <button
                    onClick={() => alert(`Simulating PDF download for ${doc.name} (${doc.fileSize || '2.4 MB'})`)}
                    className="w-8 h-8 rounded-xl bg-[#202126] hover:bg-[#292B32] text-[#A5A6AC] hover:text-[#F5F5F5] border border-[#393B42] flex items-center justify-center transition-all"
                    title="Download document copy"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => onDeleteDocument(doc.id)}
                  className="w-8 h-8 rounded-xl bg-[#202126] hover:bg-rose-950/40 text-[#A5A6AC] hover:text-rose-400 border border-[#393B42] flex items-center justify-center transition-all"
                  title="Delete document"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* DOCUMENT PREVIEW MODAL */}
      {selectedDocForPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#17191D] border border-[#393B42] rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-cockpit">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#393B42]">
              <div>
                <span className="text-[10px] font-mono text-[#C7F36B] uppercase font-bold">
                  Certified Telemetry Vault
                </span>
                <h3 className="text-lg font-bold text-[#F5F5F5] mt-0.5">
                  {selectedDocForPreview.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDocForPreview(null)}
                className="w-8 h-8 rounded-xl bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Mock Certificate Paper Look */}
            <div className="bg-[#202126] p-6 rounded-2xl border border-[#393B42] space-y-4 font-mono text-xs">
              <div className="text-center pb-3 border-b border-[#393B42]">
                <div className="text-[#C7F36B] font-bold text-sm tracking-wider uppercase">
                  {selectedDocForPreview.category}
                </div>
                <div className="text-[11px] text-[#A5A6AC]">{selectedDocForPreview.issuedBy}</div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div>
                  <span className="text-[#A5A6AC] block">Document Ref</span>
                  <span className="font-bold text-[#F5F5F5]">{selectedDocForPreview.docNumber}</span>
                </div>
                <div>
                  <span className="text-[#A5A6AC] block">Vehicle Plate</span>
                  <span className="font-bold text-[#C7F36B]">{activeCar.plate}</span>
                </div>
                <div>
                  <span className="text-[#A5A6AC] block">Chassis VIN</span>
                  <span className="text-[#F5F5F5]">{activeCar.vin || 'WP0AF2A91RS192842'}</span>
                </div>
                <div>
                  <span className="text-[#A5A6AC] block">Valid Until</span>
                  <span className="font-bold text-[#F5F5F5]">{selectedDocForPreview.expiryDate}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#17191D] border border-[#393B42]/50 text-[#A5A6AC] text-[10px]">
                Verification Hash: sha256:911a8b92c4819d7ff1009ae827419
                <br />
                Status: Verified Genuine Document
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setSelectedDocForPreview(null)}
                className="px-4 py-2 rounded-xl bg-[#202126] text-xs font-semibold text-[#A5A6AC] hover:text-white"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading ${selectedDocForPreview.name} PDF`);
                  setSelectedDocForPreview(null);
                }}
                className="px-5 py-2 rounded-xl bg-[#C7F36B] text-black font-bold text-xs uppercase tracking-wider shadow-lime-glow hover:bg-[#b5e856]"
              >
                Download PDF
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useProducts } from '../../context/ProductContext';
import {
  ShieldCheck,
  Users,
  TrendingUp,
  Package,
  CheckCircle2,
  XCircle,
  FileText,
  AlertTriangle,
  Eye,
  Trash2
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const { kycRequests, updateKycStatus, orders } = useOrders();
  const { products, deleteProduct } = useProducts();

  const [feedback, setFeedback] = useState('');
  const [selectedKycDoc, setSelectedKycDoc] = useState(null);

  const totalGMV = orders.reduce((sum, o) => sum + o.totalAmount, 0) + 48200;

  const handleApprove = (id, name) => {
    updateKycStatus(id, 'verified');
    setFeedback(`Farmer KYC for "${name}" approved successfully!`);
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleReject = (id, name) => {
    updateKycStatus(id, 'rejected');
    setFeedback(`Farmer KYC for "${name}" rejected.`);
    setTimeout(() => setFeedback(''), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      {/* Toast Alert */}
      {feedback && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-xl flex items-center space-x-2 text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Header */}
        <div className="bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'}
              alt={user?.fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-purple-500/40"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-black">{user?.fullName || 'Dr. Arvind Mehta'}</h1>
                <span className="bg-purple-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-purple-200 mt-1">
                Platform Governance & Agricultural Standards Authority • Agri Connect Central Node
              </p>
            </div>
          </div>

          <div className="bg-white/10 px-4 py-2.5 rounded-2xl backdrop-blur-md text-xs font-semibold text-purple-100 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Integrity Guard: Active</span>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Merchandise Value</span>
            <span className="text-2xl font-black text-slate-900 block">₹{totalGMV.toLocaleString()}</span>
            <p className="text-[11px] text-emerald-600 font-semibold">+24.8% month-over-month</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Farmers</span>
            <span className="text-2xl font-black text-slate-900 block">854 Verified</span>
            <p className="text-[11px] text-slate-400">12 states across India</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending KYC Reviews</span>
            <span className="text-2xl font-black text-amber-600 block">
              {kycRequests.filter(k => k.status === 'pending').length} Submissions
            </span>
            <p className="text-[11px] text-amber-600 font-semibold">Requires verification audit</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Crops Listed</span>
            <span className="text-2xl font-black text-slate-900 block">{products.length} Batches</span>
            <p className="text-[11px] text-slate-400">Direct marketplace listings</p>
          </div>
        </div>

        {/* Section 1: Farmer KYC Approval Queue */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Farmer KYC Verification Queue</h2>
              <p className="text-xs text-slate-500">
                Review land records (7/12, Patta) and identity proofs to grant green verified status.
              </p>
            </div>
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
              {kycRequests.length} Submissions
            </span>
          </div>

          <div className="space-y-4">
            {kycRequests.map((k) => (
              <div
                key={k.id}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2.5">
                    <span className="font-bold text-sm text-slate-900">{k.farmerName}</span>
                    <StatusBadge status={k.status} />
                    <span className="text-xs text-slate-400">• Submitted {k.submittedDate}</span>
                  </div>

                  <p className="text-xs text-slate-600">
                    Farm: <strong>{k.farmName}</strong> ({k.farmSize}) • Location: <strong>{k.city}</strong>
                  </p>

                  <p className="text-xs text-slate-500 flex items-center space-x-1">
                    <FileText className="w-3.5 h-3.5 text-purple-600" />
                    <span>Document: {k.documentType}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-3 self-end lg:self-auto">
                  <button
                    onClick={() => setSelectedKycDoc(k)}
                    className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 flex items-center space-x-1 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Record</span>
                  </button>

                  {k.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(k.id, k.farmerName)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center space-x-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>

                      <button
                        onClick={() => handleReject(k.id, k.farmerName)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center space-x-1"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Marketplace Listing Moderation */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Crop Catalog Moderation</h2>
              <p className="text-xs text-slate-500">
                Audit product quality, accurate price reporting, and organic claims.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-500">
              {products.length} Products Live
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Produce Title</th>
                  <th className="py-3 px-4">Farmer</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Organic</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4 font-bold text-slate-900">{p.title}</td>
                    <td className="py-3 px-4">{p.farmerName} ({p.farmerCity})</td>
                    <td className="py-3 px-4 font-semibold">₹{p.price} / {p.unit}</td>
                    <td className="py-3 px-4">
                      {p.isOrganic ? (
                        <span className="text-emerald-700 font-bold">Yes (Organic)</span>
                      ) : (
                        <span className="text-slate-400">Conventional</span>
                      )}
                    </td>
                    <td className="py-3 px-4">{p.stock} {p.unit}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => {
                          deleteProduct(p.id);
                          setFeedback(`Listing "${p.title}" delisted by admin.`);
                          setTimeout(() => setFeedback(''), 3000);
                        }}
                        className="text-red-500 hover:text-red-700 font-bold text-xs"
                      >
                        Delist Listing
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* KYC Document Inspection Modal */}
      {selectedKycDoc && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">
                Farmer Record: {selectedKycDoc.farmerName}
              </h3>
              <button
                onClick={() => setSelectedKycDoc(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <img
              src={selectedKycDoc.documentImage}
              alt="Land Record Proof"
              className="w-full h-56 object-cover rounded-2xl border border-slate-200"
            />

            <div className="text-xs space-y-1.5 text-slate-600 bg-slate-50 p-4 rounded-2xl">
              <p>Document: <strong>{selectedKycDoc.documentType}</strong></p>
              <p>Farm: <strong>{selectedKycDoc.farmName}</strong> ({selectedKycDoc.farmSize})</p>
              <p>Contact: <strong>{selectedKycDoc.phone}</strong> • {selectedKycDoc.email}</p>
            </div>

            <div className="pt-2 flex justify-end space-x-2">
              <button
                onClick={() => setSelectedKycDoc(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
              >
                Close
              </button>
              {selectedKycDoc.status === 'pending' && (
                <button
                  onClick={() => {
                    handleApprove(selectedKycDoc.id, selectedKycDoc.farmerName);
                    setSelectedKycDoc(null);
                  }}
                  className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow"
                >
                  Approve Record
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

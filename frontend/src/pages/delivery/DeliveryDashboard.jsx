import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import {
  Truck,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  ShieldCheck,
  TrendingUp,
  Package,
  ArrowRight
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export const DeliveryDashboard = () => {
  const { user } = useAuth();
  const { deliveryJobs, orders, acceptDeliveryJob, verifyDeliveryOtp } = useOrders();

  const [activeTab, setActiveTab] = useState('available'); // 'available', 'active', 'history'
  const [otpInputs, setOtpInputs] = useState({});
  const [feedback, setFeedback] = useState(null);

  // Active orders assigned to this delivery partner
  const myAssignedOrders = orders.filter(
    o => o.deliveryPartnerId === (user?.id || 20) || o.status === 'in_transit'
  );

  const completedTrips = orders.filter(
    o => o.status === 'delivered' && (o.deliveryPartnerId === (user?.id || 20) || o.deliveryPartnerName?.includes('Vikram'))
  );

  const totalEarnings = completedTrips.length * 450 + 1280;

  const handleAcceptJob = (job) => {
    acceptDeliveryJob(job.id, user || {
      id: 20,
      fullName: 'Vikram Jadhav',
      phone: '+91 91234 56780',
      vehicleType: 'Tata Ace (Mini Truck)',
      vehicleNumber: 'MH-15-EC-4021'
    });
    setFeedback({ success: true, message: `Accepted delivery ${job.id}! Navigate to Active Trips to complete.` });
    setActiveTab('active');
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleOtpSubmit = (orderId) => {
    const code = otpInputs[orderId];
    if (!code) {
      setFeedback({ success: false, message: 'Please enter the 4-digit OTP provided by the buyer.' });
      return;
    }
    const res = verifyDeliveryOtp(orderId, code);
    setFeedback(res);
    if (res.success) {
      setOtpInputs(prev => ({ ...prev, [orderId]: '' }));
    }
    setTimeout(() => setFeedback(null), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      {/* Toast Alert */}
      {feedback && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-xl flex items-center space-x-2 text-sm font-semibold animate-bounce text-white ${
            feedback.success ? 'bg-emerald-700' : 'bg-red-700'
          }`}
        >
          {feedback.success ? <CheckCircle2 className="w-5 h-5 text-emerald-300" /> : <AlertCircle className="w-5 h-5 text-red-300" />}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Driver Profile Header */}
        <div className="bg-gradient-to-r from-amber-700 via-amber-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'}
              alt={user?.fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-amber-400/40"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-black">{user?.fullName || 'Vikram Jadhav'}</h1>
                <span className="bg-amber-400 text-amber-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                  Verified Courier
                </span>
              </div>
              <p className="text-xs text-amber-100 mt-1">
                Vehicle: <strong>{user?.vehicleType || 'Tata Ace Mini Truck'}</strong> • Plate: <strong>{user?.vehicleNumber || 'MH-15-EC-4021'}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-black/20 p-3 rounded-2xl backdrop-blur-md">
            <div className="text-right">
              <span className="text-[10px] text-amber-200 block uppercase">Logistics Status</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center justify-end space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Active & Ready for Pickups</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Available Pickups</span>
            <span className="text-2xl font-black text-slate-900 block">{deliveryJobs.filter(j => j.status === 'open').length} Nearby Jobs</span>
            <p className="text-[11px] text-slate-400">Direct farm pickups in your district</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Missions</span>
            <span className="text-2xl font-black text-amber-600 block">{myAssignedOrders.length} In Transit</span>
            <p className="text-[11px] text-slate-400">OTP needed for completion</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estimated Earnings</span>
            <span className="text-2xl font-black text-emerald-700 block">₹{totalEarnings.toFixed(2)}</span>
            <p className="text-[11px] text-slate-400">Directly settled per successful trip</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('available')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'available'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Available Jobs ({deliveryJobs.filter(j => j.status === 'open').length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'active'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Active Missions ({myAssignedOrders.length})
          </button>
        </div>

        {/* Tab 1: Available Jobs */}
        {activeTab === 'available' && (
          <div className="space-y-4">
            {deliveryJobs.filter(j => j.status === 'open').length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
                <Truck className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="font-bold text-sm">No new delivery jobs pending right now.</p>
                <p className="text-xs text-slate-400 mt-1">Check back once farmers pack additional buyer orders.</p>
              </div>
            ) : (
              deliveryJobs
                .filter(j => j.status === 'open')
                .map((job) => (
                  <div
                    key={job.id}
                    className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <span className="font-black text-sm text-slate-900">{job.id}</span>
                        <StatusBadge status="open" />
                        <span className="text-xs font-bold text-slate-500">• {job.distance} Route</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Pickup Farm</p>
                          <p className="font-bold text-slate-800">{job.farmerName}</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">{job.pickupAddress}</p>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Destination Buyer</p>
                          <p className="font-bold text-slate-800">{job.buyerName}</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">{job.dropAddress}</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500">
                        Cargo Payload: <strong>{job.packageWeight}</strong>
                      </p>
                    </div>

                    <div className="flex items-center justify-between lg:flex-col lg:items-end gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      <div className="text-left lg:text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">Driver Fee</span>
                        <span className="text-2xl font-black text-emerald-700">₹{job.payout.toFixed(2)}</span>
                      </div>
                      <button
                        onClick={() => handleAcceptJob(job)}
                        className="px-5 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md shadow-amber-600/30 transition-all flex items-center space-x-1.5"
                      >
                        <Truck className="w-4 h-4" />
                        <span>Accept Delivery Mission</span>
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {/* Tab 2: Active Missions & OTP Handover */}
        {activeTab === 'active' && (
          <div className="space-y-6">
            {myAssignedOrders.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="font-bold text-sm">No ongoing deliveries currently.</p>
                <button
                  onClick={() => setActiveTab('available')}
                  className="mt-3 text-xs font-bold text-amber-600 hover:underline"
                >
                  Accept a new job from the available list
                </button>
              </div>
            ) : (
              myAssignedOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
                    <div>
                      <div className="flex items-center space-x-3">
                        <span className="font-black text-base text-slate-900">{ord.id}</span>
                        <StatusBadge status={ord.status} />
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">Assigned Courier Delivery Order</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-xs font-bold text-emerald-700">Payout: ₹450.00</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    <div className="space-y-2">
                      <p className="font-bold text-slate-700">Drop Address:</p>
                      <p className="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        {ord.deliveryAddress}
                      </p>
                      <p className="text-slate-500">
                        Customer: <strong>{ord.buyerName}</strong> ({ord.buyerPhone})
                      </p>
                    </div>

                    {/* OTP Entry Card for Driver */}
                    <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200 space-y-3">
                      <div className="flex items-center space-x-2 text-amber-900 font-bold">
                        <KeyRound className="w-4 h-4 text-amber-600" />
                        <span>Buyer Handover Verification</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-normal">
                        Ask buyer for their 4-digit Delivery OTP upon inspecting produce at destination.
                      </p>

                      {ord.status === 'delivered' ? (
                        <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl font-bold flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Delivery Complete! Trip Payout Settled.</span>
                        </div>
                      ) : (
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            maxLength={4}
                            value={otpInputs[ord.id] || ''}
                            onChange={(e) =>
                              setOtpInputs({ ...otpInputs, [ord.id]: e.target.value })
                            }
                            placeholder="Enter 4-digit OTP..."
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-bold text-xs focus:ring-2 focus:ring-amber-500"
                          />
                          <button
                            onClick={() => handleOtpSubmit(ord.id)}
                            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md shrink-0 transition-colors"
                          >
                            Verify & Complete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryDashboard;

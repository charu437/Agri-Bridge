import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MapPin,
  Phone,
  KeyRound,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import StatusBadge from '../components/common/StatusBadge';

export const OrderTrackingPage = () => {
  const { orders, verifyDeliveryOtp } = useOrders();
  const [searchParams] = useSearchParams();

  const urlOrderId = searchParams.get('orderId');
  const [selectedOrderId, setSelectedOrderId] = useState(() => {
    if (urlOrderId && orders.some(o => o.id === urlOrderId)) return urlOrderId;
    return orders[0]?.id || '';
  });

  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpFeedback, setOtpFeedback] = useState(null);

  const currentOrder = orders.find(o => o.id === selectedOrderId) || orders[0];

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!currentOrder) return;
    const res = verifyDeliveryOtp(currentOrder.id, enteredOtp);
    setOtpFeedback(res);
    if (res.success) {
      setEnteredOtp('');
    }
    setTimeout(() => setOtpFeedback(null), 4000);
  };

  if (!currentOrder) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center max-w-md shadow-sm">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-slate-800">No Orders Found</h2>
          <p className="text-xs text-slate-500 mt-2 mb-4">You have not placed any orders yet.</p>
          <Link to="/marketplace" className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl">
            Go to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Order Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Live Crop Dispatch Tracker</h1>
            <p className="text-xs text-slate-500 mt-1">
              Real-time milestone tracking with cryptographic OTP handover verification.
            </p>
          </div>

          {/* Switch Order Dropdown */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-500">Select Order:</span>
            <select
              value={selectedOrderId}
              onChange={(e) => setSelectedOrderId(e.target.value)}
              className="text-xs font-bold bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            >
              {orders.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.id} ({o.items[0]?.title.slice(0, 18)}... - ₹{o.totalAmount})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Card & Overview */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
            <div>
              <div className="flex items-center space-x-3">
                <span className="text-lg font-black text-slate-900">{currentOrder.id}</span>
                <StatusBadge status={currentOrder.status} />
              </div>
              <p className="text-xs text-slate-400 mt-1">Placed on {currentOrder.date}</p>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-xs text-slate-400 block">Total Escrow Value</span>
              <span className="text-2xl font-black text-emerald-700">₹{currentOrder.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Visual Milestone Timeline */}
          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">Dispatch Milestones</h3>
            <div className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                {currentOrder.timeline.map((step, idx) => (
                  <div key={idx} className="relative flex sm:flex-col items-center sm:items-center text-left sm:text-center space-x-3 sm:space-x-0">
                    {/* Circle icon */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mb-2 font-bold text-xs transition-colors ${
                        step.done
                          ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </div>

                    <div>
                      <p className={`text-xs font-bold ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.label}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* OTP Verification & Driver Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
            {/* Courier Info */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Truck className="w-4 h-4 text-emerald-600" />
                <span>Assigned Logistics Courier</span>
              </span>

              <div>
                <p className="font-bold text-sm text-slate-900">{currentOrder.deliveryPartnerName}</p>
                {currentOrder.vehicle && (
                  <p className="text-xs text-slate-600 mt-0.5">{currentOrder.vehicle}</p>
                )}
                {currentOrder.deliveryPartnerPhone && (
                  <p className="text-xs text-slate-500 mt-1 flex items-center space-x-1">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{currentOrder.deliveryPartnerPhone}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-200/60 flex items-start space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>Destination: {currentOrder.deliveryAddress}</span>
              </div>
            </div>

            {/* OTP Handover Security Box */}
            <div className="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center space-x-1.5">
                  <KeyRound className="w-4 h-4 text-emerald-600" />
                  <span>Secure Delivery OTP</span>
                </span>
                <span className="text-[10px] font-bold bg-emerald-200/70 text-emerald-800 px-2 py-0.5 rounded">
                  Buyer Verification
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-emerald-200 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Share with driver upon arrival</p>
                  <p className="text-2xl font-black tracking-widest text-emerald-700">
                    {currentOrder.deliveryOtp}
                  </p>
                </div>
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
              </div>

              {/* Driver Delivery OTP verification simulator */}
              {currentOrder.status !== 'delivered' && (
                <form onSubmit={handleVerifyOtp} className="pt-1 space-y-2">
                  <p className="text-[11px] text-slate-600 font-medium">
                    (Demo Action: Test OTP confirmation as Delivery Driver)
                  </p>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      maxLength={4}
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      placeholder="Enter 4-digit OTP..."
                      className="w-full text-xs font-bold px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors shrink-0"
                    >
                      Confirm Delivery
                    </button>
                  </div>
                  {otpFeedback && (
                    <div
                      className={`text-xs p-2 rounded-lg font-semibold flex items-center space-x-1.5 ${
                        otpFeedback.success
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {otpFeedback.success ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <AlertCircle className="w-4 h-4" />
                      )}
                      <span>{otpFeedback.message}</span>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Ordered Crops Manifest */}
          <div className="pt-6 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Ordered Produce Items</h4>
            <div className="space-y-3">
              {currentOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center space-x-3">
                    <img src={item.image} alt={item.title} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="font-bold text-slate-800">{item.title}</p>
                      <p className="text-[10px] text-slate-500">Farmer: {item.farmerName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-800">{item.quantity} {item.unit}</p>
                    <p className="text-[10px] text-slate-400">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;

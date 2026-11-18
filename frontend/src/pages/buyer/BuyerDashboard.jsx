import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import {
  Package,
  ShoppingBag,
  Truck,
  ArrowRight,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export const BuyerDashboard = () => {
  const { user } = useAuth();
  const { orders } = useOrders();
  const navigate = useNavigate();

  const buyerOrders = orders.filter(o => o.buyerId === (user?.id || 10));

  const totalSpent = buyerOrders
    .filter(o => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const activeDeliveries = buyerOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled');

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'}
              alt={user?.fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-blue-500/40"
            />
            <div>
              <h1 className="text-2xl font-black">{user?.fullName || 'Priya Sharma'}</h1>
              <p className="text-xs text-blue-200 mt-1 flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{user?.deliveryAddress || 'Baner Road, Pune'}</span>
              </p>
            </div>
          </div>

          <Link
            to="/marketplace"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-all flex items-center space-x-2 self-start md:self-auto"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Farm Marketplace</span>
          </Link>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Direct Orders</span>
            <span className="text-2xl font-black text-slate-900 block">{buyerOrders.length} Completed</span>
            <p className="text-[11px] text-slate-400">Direct from certified organic growers</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Shipments</span>
            <span className="text-2xl font-black text-emerald-600 block">{activeDeliveries.length} In Transit</span>
            <p className="text-[11px] text-slate-400">Real-time OTP verification protected</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Cumulative Spend</span>
            <span className="text-2xl font-black text-slate-900 block">₹{totalSpent.toFixed(2)}</span>
            <p className="text-[11px] text-emerald-600 font-semibold">Estimated 28% saved vs retail brokers</p>
          </div>
        </div>

        {/* Orders History & Live Tracking Cards */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Your Agricultural Orders</h2>
              <p className="text-xs text-slate-500">Track milestones from harvesting to doorstep arrival.</p>
            </div>
          </div>

          {buyerOrders.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <Package className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-500">You haven't placed any orders yet.</p>
              <Link to="/marketplace" className="inline-block text-xs font-bold text-emerald-600">
                Browse Fresh Crops
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {buyerOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2.5">
                      <span className="font-black text-sm text-slate-900">{ord.id}</span>
                      <StatusBadge status={ord.status} />
                      <span className="text-xs text-slate-400">• {ord.date}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {ord.items.map((i, idx) => (
                        <span key={idx} className="bg-white px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-700 border border-slate-200/60">
                          {i.quantity} {i.unit} {i.title}
                        </span>
                      ))}
                    </div>

                    <p className="text-[11px] text-slate-500 pt-1">
                      Payment: {ord.paymentMethod} • Delivery: {ord.deliveryAddress}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end space-x-4 border-t md:border-t-0 pt-3 md:pt-0">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block uppercase font-semibold">Total Paid</span>
                      <span className="text-lg font-black text-slate-900">₹{ord.totalAmount.toFixed(2)}</span>
                    </div>

                    <button
                      onClick={() => navigate(`/track?orderId=${ord.id}`)}
                      className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center space-x-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Track Order</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;

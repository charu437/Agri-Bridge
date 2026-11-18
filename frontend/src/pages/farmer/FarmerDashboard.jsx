import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import { useOrders } from '../../context/OrderContext';
import {
  Sprout,
  Package,
  TrendingUp,
  AlertTriangle,
  Plus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export const FarmerDashboard = () => {
  const { user } = useAuth();
  const { products } = useProducts();
  const { orders, updateOrderStatus } = useOrders();

  // Filter farmer's products and orders
  const myProducts = products.filter(p => p.farmerId === (user?.id || 1));
  const myOrders = orders.filter(o => o.items.some(i => i.farmerId === (user?.id || 1)));

  const totalSales = myOrders
    .filter(o => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const lowStockCrops = myProducts.filter(p => p.stock < 100);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
              alt={user?.fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-emerald-500/40"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-black">{user?.fullName || 'Rameshwar Patil'}</h1>
                <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>KYC Verified</span>
                </span>
              </div>
              <p className="text-xs text-emerald-200 mt-1">
                {user?.farmName || 'Green Valley Organics'} • {user?.farmSize || '14 Acres'} • {user?.city || 'Nashik'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/farmer/products"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-md transition-all flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Manage Produce Catalog</span>
            </Link>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Produce Revenue</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-slate-900">₹{totalSales.toFixed(2)}</span>
              <span className="text-xs font-bold text-emerald-600 flex items-center">
                <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +18.4%
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Zero broker commissions withheld</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Produce Listings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-slate-900">{myProducts.length} Crops</span>
              <span className="text-xs font-bold text-emerald-600">All Live</span>
            </div>
            <p className="text-[11px] text-slate-400">Across 3 harvest categories</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Orders Received</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-slate-900">{myOrders.length} Orders</span>
              <span className="text-xs font-bold text-blue-600">Direct Buyers</span>
            </div>
            <p className="text-[11px] text-slate-400">Escrow backed guarantee</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Low Stock Warnings</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-amber-600">{lowStockCrops.length} Crops</span>
              <span className="text-xs font-bold text-amber-600 flex items-center">
                <AlertTriangle className="w-3.5 h-3.5 mr-0.5" /> Needs Harvest
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Replenish before sold out</p>
          </div>
        </div>

        {/* Orders Received Management Section */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Direct Buyer Orders</h2>
              <p className="text-xs text-slate-500">Confirm and pack crops ready for logistics pickup.</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              {myOrders.length} Total Orders
            </span>
          </div>

          {myOrders.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">No orders received yet.</p>
          ) : (
            <div className="space-y-4">
              {myOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2.5">
                      <span className="font-black text-sm text-slate-900">{ord.id}</span>
                      <StatusBadge status={ord.status} />
                      <span className="text-xs font-bold text-slate-500">• {ord.date}</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Buyer: <strong>{ord.buyerName}</strong> ({ord.buyerPhone})
                    </p>
                    <p className="text-xs text-slate-500">
                      Items: {ord.items.map(i => `${i.quantity} ${i.unit} ${i.title}`).join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block uppercase">Order Value</span>
                      <span className="text-base font-black text-slate-900">₹{ord.totalAmount.toFixed(2)}</span>
                    </div>

                    {/* Action buttons based on status */}
                    {ord.status === 'placed' && (
                      <button
                        onClick={() => updateOrderStatus(ord.id, 'confirmed')}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                      >
                        Confirm Order
                      </button>
                    )}
                    {ord.status === 'confirmed' && (
                      <button
                        onClick={() => updateOrderStatus(ord.id, 'packed')}
                        className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                      >
                        Mark as Packed
                      </button>
                    )}
                    {(ord.status === 'packed' || ord.status === 'in_transit') && (
                      <span className="text-xs font-bold text-slate-500 bg-white px-3 py-2 rounded-xl border border-slate-200">
                        Pickup OTP: <strong className="text-emerald-700">{ord.pickupOtp}</strong>
                      </span>
                    )}
                    {ord.status === 'delivered' && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-xl">
                        ✓ Dispatched & Paid
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Inventory Glimpse */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">Current Crop Listings</h2>
            <Link
              to="/farmer/products"
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
            >
              <span>Manage Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {myProducts.slice(0, 3).map((p) => (
              <div key={p.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center space-x-3">
                <img src={p.image} alt={p.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div>
                  <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{p.title}</h4>
                  <p className="text-[11px] text-slate-500">₹{p.price} / {p.unit}</p>
                  <span className={`text-[10px] font-bold ${p.stock < 100 ? 'text-amber-600' : 'text-emerald-600'}`}>
                    Stock: {p.stock} {p.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;

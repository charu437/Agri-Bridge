import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  Sprout,
  Search,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Truck,
  Users,
  CheckCircle2,
  Star,
  MapPin,
  Leaf,
  Sparkles
} from 'lucide-react';

export const LandingPage = () => {
  const { products, categories } = useProducts();
  const { addToCart } = useCart();
  const { switchRole } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const featuredProducts = products.slice(0, 4);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/marketplace');
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, product.minOrder || 1);
    setToastMessage(`Added ${product.minOrder || 1} ${product.unit} of "${product.title}" to cart!`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Toast popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-xl flex items-center space-x-2 text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 text-white pt-12 pb-24 md:pt-20 md:pb-32">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
                <Leaf className="w-4 h-4 text-emerald-400" />
                <span>Zero Commission • 100% Direct Farm Marketplace</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]">
                Fresh Harvest Direct From <span className="text-emerald-400 underline decoration-emerald-500/50 decoration-wavy">Real Farmers</span> To Your Doorstep
              </h1>

              <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl leading-relaxed">
                Connect directly with certified farmers across regions. Eliminate predatory middleman commissions, secure verified farm-fresh produce, and track local delivery in real time with OTP security.
              </p>

              {/* Instant Search Bar */}
              <form onSubmit={handleSearchSubmit} className="pt-2 max-w-xl mx-auto lg:mx-0">
                <div className="relative flex items-center bg-white rounded-2xl p-1.5 shadow-2xl shadow-emerald-950/50 border-2 border-emerald-400/40">
                  <Search className="w-5 h-5 text-slate-400 ml-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search organic tomatoes, wheat, Alphonso mangoes, spices..."
                    className="w-full bg-transparent px-3.5 py-3 text-slate-800 text-sm focus:outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors shadow-md shadow-emerald-600/30 flex items-center space-x-1.5"
                  >
                    <span>Search</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Quick trust metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-700/50 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <p className="text-2xl font-black text-white">850+</p>
                  <p className="text-xs text-emerald-200">Verified Farmers</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">0%</p>
                  <p className="text-xs text-emerald-200">Brokerage Cuts</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white">24-48h</p>
                  <p className="text-xs text-emerald-200">Farm-to-Door Delivery</p>
                </div>
              </div>
            </div>

            {/* Right Card / Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl text-slate-900 relative">
                {/* Floating Fresh Badge */}
                <div className="absolute -top-3 -right-3 bg-amber-500 text-white font-black text-xs px-3.5 py-1.5 rounded-full shadow-lg flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Harvested Today</span>
                </div>

                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
                  alt="Farm Fresh Veggies"
                  className="w-full h-56 object-cover rounded-2xl shadow-inner mb-5"
                />

                <div className="bg-white rounded-2xl p-4 shadow-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        Organic Certified
                      </span>
                      <h4 className="text-base font-bold text-slate-900 mt-1">Direct Farm Harvest Basket</h4>
                    </div>
                    <span className="text-lg font-black text-emerald-700">₹450</span>
                  </div>

                  <p className="text-xs text-slate-500">
                    Sourced from Patil Organic Agro, Nashik. Triple-sorted and packed in biodegradable crates.
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>140 km from your city</span>
                    </span>
                    <Link
                      to="/marketplace"
                      className="font-bold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
                    >
                      <span>Explore Catalog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Horizontal Showcase */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Browse by Crop Category</h2>
              <p className="text-xs sm:text-sm text-slate-500">Pure agricultural produce harvested directly from local soils</p>
            </div>
            <Link
              to="/marketplace"
              className="text-xs sm:text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/marketplace?category=${cat.id}`}
                className="group p-4 bg-slate-50 hover:bg-emerald-50 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-all text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden mb-3 ring-2 ring-emerald-500/20 group-hover:scale-105 transition-transform">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-emerald-800 leading-snug">
                  {cat.name}
                </h3>
                <span className="text-[11px] text-slate-400 mt-1">{cat.itemCount} items</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Farm Produce */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-600 bg-emerald-100/60 px-2.5 py-1 rounded-md">
                Direct From Farm
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-2">
                Featured Seasonal Harvests
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Verified batches available for immediate dispatch with guaranteed freshness.
              </p>
            </div>
            <Link
              to="/marketplace"
              className="mt-4 sm:mt-0 inline-flex items-center space-x-1 text-sm font-bold text-emerald-700 hover:text-emerald-800"
            >
              <span>Full Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Crop image with badges */}
                <div className="relative h-48 overflow-hidden group">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {prod.isOrganic && (
                    <span className="absolute top-3 left-3 bg-emerald-600/90 backdrop-blur-sm text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-sm">
                      100% Organic
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold px-2 py-0.5 rounded">
                    Stock: {prod.stock} {prod.unit}
                  </span>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span className="text-emerald-700 font-semibold">{prod.categoryName}</span>
                      <span className="flex items-center text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-current mr-0.5" />
                        {prod.rating} ({prod.reviewsCount})
                      </span>
                    </div>

                    <Link to={`/product/${prod.id}`}>
                      <h3 className="font-bold text-sm text-slate-900 hover:text-emerald-600 line-clamp-1">
                        {prod.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-slate-500 mt-1 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{prod.farmerName} • {prod.farmerCity}</span>
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block -mb-0.5">Price / {prod.unit}</span>
                      <span className="text-lg font-black text-slate-900">₹{prod.price.toFixed(2)}</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(prod)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-colors shadow-sm flex items-center space-x-1"
                    >
                      <span>Add</span>
                      <span className="text-[10px] opacity-80">({prod.minOrder} {prod.unit})</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - The 4 Roles Section */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-600 bg-emerald-100/60 px-3 py-1 rounded-md">
              Ecosystem Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
              One Unified Platform, Four Specialized Portals
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Every participant enjoys a tailored experience designed specifically for their role in the agricultural supply chain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Role 1: Farmer */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-emerald-400 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">1. Farmer Portal</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                List crops with quantity, minimum order, unit rates, and harvest dates. View received orders, print dispatch manifests, and receive direct payments.
              </p>
              <button
                onClick={() => { switchRole('farmer'); navigate('/farmer/dashboard'); }}
                className="mt-4 text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
              >
                <span>Demo Farmer Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Role 2: Buyer */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">2. Buyer Marketplace</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Filter fresh produce by category, price, and distance. Add to cart, pay via simulated card/UPI, and monitor shipments with live order tracking.
              </p>
              <button
                onClick={() => { switchRole('buyer'); navigate('/marketplace'); }}
                className="mt-4 text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
              >
                <span>Demo Buyer Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Role 3: Delivery Partner */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-amber-400 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">3. Delivery Logistics</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Local drivers review open pickup jobs, accept routes, confirm pickup from farm, and verify final handoff via secure 6-digit OTP codes.
              </p>
              <button
                onClick={() => { switchRole('delivery'); navigate('/delivery/dashboard'); }}
                className="mt-4 text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-1"
              >
                <span>Demo Delivery Terminal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Role 4: Admin */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-purple-400 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">4. Admin Governance</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Oversee total platform GMV, approve farmer KYC submissions, moderate listings, resolve disputes, and maintain platform integrity.
              </p>
              <button
                onClick={() => { switchRole('admin'); navigate('/admin/dashboard'); }}
                className="mt-4 text-xs font-bold text-purple-600 hover:text-purple-700 flex items-center space-x-1"
              >
                <span>Demo Admin Console</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="py-16 bg-gradient-to-r from-emerald-800 to-emerald-950 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Ready to Experience Fair Agricultural Trading?
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base max-w-2xl mx-auto">
            Join thousands of progressive farmers and conscious buyers cutting out middlemen, improving crop realizations, and enjoying farm-fresh food.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              to="/register"
              className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-6 py-3 rounded-xl shadow-lg transition-all"
            >
              Register Free Today
            </Link>
            <Link
              to="/marketplace"
              className="bg-emerald-700/80 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl border border-emerald-500/30 transition-all"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

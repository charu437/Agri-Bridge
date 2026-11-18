import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Sprout,
  Users,
  Truck,
  ShieldCheck,
  ArrowRight,
  Upload,
  CheckCircle2
} from 'lucide-react';

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('farmer');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    city: 'Nashik',
    state: 'Maharashtra',
    farmName: '',
    farmSize: '',
    vehicleType: 'Mini Truck (Tata Ace)',
    vehicleNumber: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    register({
      ...formData,
      role
    });

    switch (role) {
      case 'farmer':
        navigate('/farmer/dashboard');
        break;
      case 'delivery':
        navigate('/delivery/dashboard');
        break;
      case 'admin':
        navigate('/admin/dashboard');
        break;
      case 'buyer':
      default:
        navigate('/marketplace');
        break;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-xl w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white mx-auto shadow-lg shadow-emerald-600/30">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Create Agri Connect Account</h2>
          <p className="text-xs text-slate-500">
            Select your role to unlock customized tools for your agricultural workflow.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-2 text-center">
            Choose Your Platform Role:
          </label>
          <div className="grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => setRole('farmer')}
              className={`p-3 rounded-2xl border text-center transition-all ${
                role === 'farmer'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Sprout className="w-5 h-5 mx-auto mb-1 text-emerald-600" />
              <span className="text-[11px] font-bold block">Farmer</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('buyer')}
              className={`p-3 rounded-2xl border text-center transition-all ${
                role === 'buyer'
                  ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-500'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Users className="w-5 h-5 mx-auto mb-1 text-blue-600" />
              <span className="text-[11px] font-bold block">Buyer</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('delivery')}
              className={`p-3 rounded-2xl border text-center transition-all ${
                role === 'delivery'
                  ? 'border-amber-600 bg-amber-50 text-amber-800 ring-2 ring-amber-500'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Truck className="w-5 h-5 mx-auto mb-1 text-amber-600" />
              <span className="text-[11px] font-bold block">Delivery</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`p-3 rounded-2xl border text-center transition-all ${
                role === 'admin'
                  ? 'border-purple-600 bg-purple-50 text-purple-800 ring-2 ring-purple-500'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-5 h-5 mx-auto mb-1 text-purple-600" />
              <span className="text-[11px] font-bold block">Admin</span>
            </button>
          </div>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Full Name</label>
              <input
                type="text"
                required
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Rameshwar Patil"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Mobile Number</label>
              <input
                type="tel"
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Email Address</label>
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="rameshwar@agriconnect.com"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Password</label>
              <input
                type="password"
                required
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">City / District</label>
              <input
                type="text"
                required
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">State</label>
              <input
                type="text"
                required
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Role-Specific fields for Farmer */}
            {role === 'farmer' && (
              <>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Farm / Estate Name</label>
                  <input
                    type="text"
                    required
                    name="farmName"
                    value={formData.farmName}
                    onChange={handleChange}
                    placeholder="e.g. Green Valley Organics"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Land Holding Size</label>
                  <input
                    type="text"
                    required
                    name="farmSize"
                    value={formData.farmSize}
                    onChange={handleChange}
                    placeholder="e.g. 12.5 Acres"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </>
            )}

            {/* Role-Specific fields for Delivery */}
            {role === 'delivery' && (
              <>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Vehicle Type</label>
                  <select
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="Mini Truck (Tata Ace)">Mini Truck (Tata Ace / Mahindra Bolero)</option>
                    <option value="Cargo Van / Tempo">Cargo Van / Eeco</option>
                    <option value="Tractor Trolley">Tractor Trolley</option>
                    <option value="Motorcycle (Express)">Motorcycle (Express Produce)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Vehicle Registration Plate</label>
                  <input
                    type="text"
                    required
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    placeholder="e.g. MH-15-EC-4021"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/30 flex items-center justify-center space-x-2 transition-all mt-6"
          >
            <span>Complete Registration as {role.toUpperCase()}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Already registered on Agri Connect? </span>
          <Link to="/login" className="font-bold text-emerald-600 hover:text-emerald-700">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

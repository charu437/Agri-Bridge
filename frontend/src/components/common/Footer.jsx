import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, HeartHandshake, Truck, PhoneCall, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <Sprout className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white">Agri</span>
                <span className="font-extrabold text-xl tracking-tight text-emerald-400">Connect</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A Smart Digital Agricultural Marketplace revolutionizing farm-to-doorstep connectivity. Empowering farmers with direct fair pricing, fast local logistics, and unadulterated fresh produce for buyers.
            </p>
            <div className="flex items-center space-x-4 pt-2 text-xs text-slate-400">
              <span className="flex items-center space-x-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Verified KYC</span>
              <span className="flex items-center space-x-1.5"><Truck className="w-4 h-4 text-emerald-400" /> Cold-Chain Ready</span>
            </div>
          </div>

          {/* Four Roles Quick Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Roles & Portals</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/farmer/dashboard" className="hover:text-emerald-400 transition-colors">🌾 Farmer Hub</Link></li>
              <li><Link to="/marketplace" className="hover:text-emerald-400 transition-colors">🛒 Buyer Marketplace</Link></li>
              <li><Link to="/delivery/dashboard" className="hover:text-emerald-400 transition-colors">🚚 Delivery Partner Terminal</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-emerald-400 transition-colors">🛡️ Admin Management</Link></li>
              <li><Link to="/se-tools" className="hover:text-emerald-400 font-semibold text-emerald-300 transition-colors">⚙️ SE Tools & Workflow</Link></li>
            </ul>
          </div>

          {/* Produce Categories */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/marketplace?cat=vegetables" className="hover:text-emerald-400 transition-colors">Fresh Vegetables</Link></li>
              <li><Link to="/marketplace?cat=fruits" className="hover:text-emerald-400 transition-colors">Organic Fruits</Link></li>
              <li><Link to="/marketplace?cat=grains" className="hover:text-emerald-400 transition-colors">Grains & Cereals</Link></li>
              <li><Link to="/marketplace?cat=spices" className="hover:text-emerald-400 transition-colors">Aromatic Spices</Link></li>
              <li><Link to="/marketplace?cat=pulses" className="hover:text-emerald-400 transition-colors">Pulses & Legumes</Link></li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Support & Help</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center space-x-2">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Kisan Helpline: 1800-AGRI-SAFE</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>support@agriconnect.org</span>
              </li>
              <li className="pt-2 text-xs text-slate-500">
                Final Year Engineering Project • Antigravity Demo
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Agri Connect. Smart Digital Agricultural Ecosystem. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Designed for Farmers, Buyers, Drivers & Administrators</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

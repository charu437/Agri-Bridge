import React from 'react';

export const StatusBadge = ({ status }) => {
  const map = {
    placed: { label: 'Order Placed', bg: 'bg-blue-50 text-blue-700 border-blue-200' },
    confirmed: { label: 'Confirmed by Farm', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    packed: { label: 'Packed & Ready', bg: 'bg-amber-50 text-amber-700 border-amber-200' },
    in_transit: { label: 'Out for Delivery', bg: 'bg-purple-50 text-purple-700 border-purple-200 animate-pulse' },
    delivered: { label: 'Delivered', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    cancelled: { label: 'Cancelled', bg: 'bg-red-50 text-red-700 border-red-200' },
    available: { label: 'In Stock', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    sold_out: { label: 'Out of Stock', bg: 'bg-slate-100 text-slate-600 border-slate-300' },
    pending: { label: 'Pending Review', bg: 'bg-amber-50 text-amber-700 border-amber-200' },
    verified: { label: 'Verified', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    rejected: { label: 'Rejected', bg: 'bg-red-50 text-red-700 border-red-200' },
    open: { label: 'Available Job', bg: 'bg-teal-50 text-teal-700 border-teal-200' },
    assigned: { label: 'Assigned', bg: 'bg-blue-50 text-blue-700 border-blue-200' }
  };

  const item = map[status] || { label: status, bg: 'bg-slate-100 text-slate-700 border-slate-200' };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${item.bg}`}>
      {item.label}
    </span>
  );
};

export default StatusBadge;

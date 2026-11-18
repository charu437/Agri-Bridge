import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_ORDERS, AVAILABLE_DELIVERY_JOBS, KYC_REQUESTS } from '../data/mockData';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('agri_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [deliveryJobs, setDeliveryJobs] = useState(() => {
    const saved = localStorage.getItem('agri_delivery_jobs');
    return saved ? JSON.parse(saved) : AVAILABLE_DELIVERY_JOBS;
  });

  const [kycRequests, setKycRequests] = useState(() => {
    const saved = localStorage.getItem('agri_kyc');
    return saved ? JSON.parse(saved) : KYC_REQUESTS;
  });

  useEffect(() => {
    localStorage.setItem('agri_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('agri_delivery_jobs', JSON.stringify(deliveryJobs));
  }, [deliveryJobs]);

  useEffect(() => {
    localStorage.setItem('agri_kyc', JSON.stringify(kycRequests));
  }, [kycRequests]);

  const generateOtp = () => Math.floor(1000 + Math.random() * 9000).toString();

  const placeOrder = (orderData) => {
    const orderId = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const pickupOtp = generateOtp();
    const deliveryOtp = generateOtp();

    const newOrder = {
      id: orderId,
      buyerId: orderData.buyerId || 10,
      buyerName: orderData.buyerName || "Priya Sharma",
      buyerPhone: orderData.buyerPhone || "+91 99887 76655",
      deliveryAddress: orderData.deliveryAddress,
      date: new Date().toLocaleString(),
      status: 'placed',
      paymentStatus: 'paid',
      paymentMethod: orderData.paymentMethod || 'UPI (Simulated)',
      totalAmount: orderData.totalAmount,
      deliveryFee: orderData.deliveryFee || 65.00,
      pickupOtp,
      deliveryOtp,
      deliveryPartnerName: "Pending Assignment",
      items: orderData.items,
      timeline: [
        { status: 'placed', time: 'Just now', label: 'Order Placed by Buyer', done: true },
        { status: 'confirmed', time: 'Awaiting', label: 'Farmer Confirmation', done: false },
        { status: 'packed', time: 'Awaiting', label: 'Packed & Ready for Pickup', done: false },
        { status: 'in_transit', time: 'Awaiting', label: 'Handed to Delivery Courier', done: false },
        { status: 'delivered', time: 'Pending', label: 'OTP-Verified Safe Delivery', done: false }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);

    // Also auto-create a delivery job for the network
    const newJob = {
      id: `JOB-${Math.floor(7000 + Math.random() * 1000)}`,
      orderId: orderId,
      farmerName: orderData.items[0]?.farmerName || "Local Farm",
      pickupAddress: "Farm Pickup Hub, Sector 3, Agro Zone",
      farmerPhone: "+91 98765 43210",
      dropAddress: orderData.deliveryAddress,
      buyerName: orderData.buyerName,
      buyerPhone: orderData.buyerPhone,
      packageWeight: `${orderData.items.reduce((s, i) => s + i.quantity, 0)} ${orderData.items[0]?.unit || 'kg'} Produce`,
      distance: "18 km",
      payout: Math.max(120, Math.round(orderData.totalAmount * 0.08)),
      status: 'open',
      urgent: true
    };
    setDeliveryJobs(prev => [newJob, ...prev]);

    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev =>
      prev.map(ord => {
        if (ord.id === orderId) {
          const updatedTimeline = ord.timeline.map(step => {
            if (step.status === newStatus) {
              return { ...step, time: 'Done just now', done: true };
            }
            return step;
          });
          return {
            ...ord,
            status: newStatus,
            timeline: updatedTimeline
          };
        }
        return ord;
      })
    );
  };

  const acceptDeliveryJob = (jobId, partner) => {
    setDeliveryJobs(prev =>
      prev.map(job => (job.id === jobId ? { ...job, status: 'assigned' } : job))
    );
    const targetJob = deliveryJobs.find(j => j.id === jobId);
    if (targetJob) {
      setOrders(prev =>
        prev.map(ord => {
          if (ord.id === targetJob.orderId) {
            return {
              ...ord,
              deliveryPartnerId: partner.id,
              deliveryPartnerName: partner.fullName,
              deliveryPartnerPhone: partner.phone,
              vehicle: `${partner.vehicleType} (${partner.vehicleNumber})`,
              status: 'in_transit'
            };
          }
          return ord;
        })
      );
    }
  };

  const verifyDeliveryOtp = (orderId, enteredOtp) => {
    const ord = orders.find(o => o.id === orderId);
    if (!ord) return { success: false, message: 'Order not found' };
    if (ord.deliveryOtp === enteredOtp.trim()) {
      updateOrderStatus(orderId, 'delivered');
      return { success: true, message: 'OTP verified! Order successfully marked as delivered.' };
    }
    return { success: false, message: 'Invalid OTP. Please check with buyer.' };
  };

  const updateKycStatus = (requestId, newStatus) => {
    setKycRequests(prev =>
      prev.map(k => (k.id === requestId ? { ...k, status: newStatus } : k))
    );
  };

  const getOrderById = (orderId) => {
    return orders.find(o => o.id === orderId);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        deliveryJobs,
        kycRequests,
        placeOrder,
        updateOrderStatus,
        acceptDeliveryJob,
        verifyDeliveryOtp,
        updateKycStatus,
        getOrderById
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import {
  ShieldCheck,
  CreditCard,
  QrCode,
  Banknote,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Truck,
  MapPin,
  Phone,
  User
} from 'lucide-react';

export const CheckoutPage = () => {
  const { cartItems, cartSubtotal, deliveryFee, grandTotal, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.fullName || 'Priya Sharma',
    phone: user?.phone || '+91 99887 76655',
    address: user?.deliveryAddress || 'Flat 402, Sunshine Heights, Baner Road',
    city: user?.city || 'Pune',
    state: user?.state || 'Maharashtra',
    pincode: user?.pincode || '411045'
  });

  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi', 'card', 'cod'
  const [isProcessing, setIsProcessing] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center max-w-md shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">Your Basket is Empty</h2>
          <p className="text-xs text-slate-500 mt-2 mb-4">Add fresh farm produce before proceeding to checkout.</p>
          <Link to="/marketplace" className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl">
            Go to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const order = placeOrder({
        buyerId: user?.id || 10,
        buyerName: formData.fullName,
        buyerPhone: formData.phone,
        deliveryAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        items: cartItems,
        totalAmount: grandTotal,
        deliveryFee,
        paymentMethod:
          paymentMethod === 'upi'
            ? 'UPI (Simulated)'
            : paymentMethod === 'card'
            ? 'Credit/Debit Card (Simulated)'
            : 'Cash on Delivery (COD)'
      });

      clearCart();
      setIsProcessing(false);
      navigate(`/track?orderId=${order.id}`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            to="/cart"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-emerald-600"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Basket</span>
          </Link>
        </div>

        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Secure Farm Checkout</h1>
        <p className="text-xs text-slate-500 mb-8">
          Complete your delivery information and select a direct payment option.
        </p>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Shipping & Payment Options */}
            <div className="lg:col-span-8 space-y-6">
              {/* Delivery Address Card */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <span>1. Delivery Destination</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Contact Phone</label>
                    <input
                      type="text"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">Street Address / House / Flat No.</label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">City / District</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">PIN / Postal Code</label>
                    <input
                      type="text"
                      name="pincode"
                      required
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                  <span>2. Payment Method</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* UPI */}
                  <label
                    onClick={() => setPaymentMethod('upi')}
                    className={`cursor-pointer rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-sm ring-1 ring-emerald-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <QrCode className="w-6 h-6 text-emerald-700" />
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="text-emerald-600"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-slate-800">Instant UPI / QR</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">GPay, PhonePe, Paytm</p>
                    </div>
                  </label>

                  {/* Card */}
                  <label
                    onClick={() => setPaymentMethod('card')}
                    className={`cursor-pointer rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                      paymentMethod === 'card'
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-sm ring-1 ring-emerald-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <CreditCard className="w-6 h-6 text-emerald-700" />
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="text-emerald-600"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-slate-800">Credit / Debit Card</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Visa, RuPay, MasterCard</p>
                    </div>
                  </label>

                  {/* COD */}
                  <label
                    onClick={() => setPaymentMethod('cod')}
                    className={`cursor-pointer rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-sm ring-1 ring-emerald-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Banknote className="w-6 h-6 text-emerald-700" />
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="text-emerald-600"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-slate-800">Cash on Delivery</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Pay courier on arrival</p>
                    </div>
                  </label>
                </div>

                {/* Simulated Payment Details Display */}
                {paymentMethod === 'upi' && (
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs space-y-2">
                    <p className="font-bold text-slate-700">Simulated UPI Escrow Flow</p>
                    <p className="text-slate-500 text-[11px]">
                      Your payment will be simulated as held in the <strong>AgriConnect Escrow Safe</strong>. Funds are disbursed to the farmer only once the delivery OTP is verified!
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Order Summary Sidebar */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6 sticky top-24">
                <h3 className="font-bold text-base text-slate-900">Items in Order ({cartItems.length})</h3>

                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2">
                        <img src={item.image} alt={item.title} className="w-8 h-8 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-slate-800 line-clamp-1">{item.title}</p>
                          <p className="text-[10px] text-slate-400">{item.quantity} {item.unit} × ₹{item.price}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-800">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-bold text-slate-800">₹{cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Logistics:</span>
                    <span className="font-bold text-slate-800">
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex justify-between text-base font-black text-slate-900">
                    <span>Total Due:</span>
                    <span className="text-emerald-700">₹{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/30 flex items-center justify-center space-x-2 disabled:opacity-50 transition-all"
                >
                  {isProcessing ? (
                    <span>Securing Direct Order...</span>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Confirm & Place Order (₹{grandTotal.toFixed(2)})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;

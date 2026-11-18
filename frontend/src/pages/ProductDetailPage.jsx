import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import {
  Star,
  MapPin,
  Calendar,
  ShieldCheck,
  Truck,
  Plus,
  Minus,
  CheckCircle2,
  ArrowLeft,
  Share2,
  Clock
} from 'lucide-react';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, products } = useProducts();
  const { addToCart } = useCart();

  const product = getProductById(id);

  const [quantity, setQuantity] = useState(() => (product ? product.minOrder || 1 : 1));
  const [toastMessage, setToastMessage] = useState('');

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center max-w-md shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">Crop Not Found</h2>
          <p className="text-xs text-slate-500 mt-2">
            The requested produce might have been sold out or delisted by the grower.
          </p>
          <Link
            to="/marketplace"
            className="mt-5 inline-block bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
          >
            Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (delta) => {
    const min = product.minOrder || 1;
    const next = quantity + delta;
    if (next >= min && next <= product.stock) {
      setQuantity(next);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setToastMessage(`Added ${quantity} ${product.unit} to your cart!`);
    setTimeout(() => setToastMessage(''), 2500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const related = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-xl flex items-center space-x-2 text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Link
            to="/marketplace"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-emerald-600"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Marketplace</span>
          </Link>
        </div>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
          {/* Left Column: Crop Imagery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-square shadow-inner">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {product.isOrganic && (
                <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-black px-3 py-1 rounded-md shadow-md uppercase tracking-wide">
                  Certified Organic
                </div>
              )}
            </div>

            {/* Farm Authenticity Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs">
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <span className="font-bold text-slate-700 block">Verified Farmer</span>
                <span className="text-[10px] text-slate-400">KYC Approved</span>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <Clock className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <span className="font-bold text-slate-700 block">Harvest Date</span>
                <span className="text-[10px] text-slate-400">{product.harvestDate}</span>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                <Truck className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <span className="font-bold text-slate-700 block">Fast Dispatch</span>
                <span className="text-[10px] text-slate-400">Within 24 Hours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing, Farmer Info & Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              {/* Category & Ratings */}
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                  {product.categoryName}
                </span>
                <div className="flex items-center space-x-1 text-xs font-bold text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400 font-normal">({product.reviewsCount} customer reviews)</span>
                </div>
              </div>

              {/* Title & Farmer Location */}
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 tracking-tight">
                {product.title}
              </h1>

              <div className="mt-3 flex items-center space-x-3 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                  {product.farmerName.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-800">{product.farmerName} • <span className="font-normal text-slate-500">{product.farmName}</span></p>
                  <p className="text-[11px] text-slate-400 flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-emerald-600" />
                    <span>{product.farmerCity}</span>
                  </p>
                </div>
              </div>

              {/* Price Banner */}
              <div className="mt-6 flex items-baseline space-x-3">
                <span className="text-3xl font-black text-slate-900">
                  ₹{product.price.toFixed(2)}
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  per {product.unit} (ex-farm gate)
                </span>
              </div>

              {/* Stock info */}
              <div className="mt-3 text-xs flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="font-semibold text-slate-700">In Stock: {product.stock} {product.unit} available</span>
                <span className="text-slate-400">|</span>
                <span className="text-slate-500">Min Order: {product.minOrder} {product.unit}</span>
              </div>

              {/* Description */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Description & Quality</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector & Subtotal Calculation */}
              <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Order Quantity ({product.unit}):</span>
                  <div className="flex items-center space-x-3 bg-slate-100 p-1 rounded-xl">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= (product.minOrder || 1)}
                      className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-700 disabled:opacity-30"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold text-slate-900 w-10 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                      className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-700 disabled:opacity-30"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-100">
                  <span className="text-xs font-bold text-emerald-900">Total Produce Price:</span>
                  <span className="text-lg font-black text-emerald-800">
                    ₹{(product.price * quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <button
                onClick={handleAddToCart}
                className="py-3 px-4 rounded-xl border-2 border-emerald-600 text-emerald-700 font-bold text-xs sm:text-sm hover:bg-emerald-50 transition-colors"
              >
                Add to Basket
              </button>
              <button
                onClick={handleBuyNow}
                className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/30 transition-all"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-bold text-slate-900 mb-6">More From This Category</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow p-4 flex items-center space-x-4"
                >
                  <img src={item.image} alt={item.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{item.title}</h4>
                    <p className="text-xs text-slate-500">{item.farmerCity}</p>
                    <p className="text-xs font-bold text-emerald-600 mt-1">₹{item.price.toFixed(2)} / {item.unit}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;

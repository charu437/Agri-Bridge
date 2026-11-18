import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import {
  Search,
  Filter,
  SlidersHorizontal,
  Star,
  MapPin,
  CheckCircle2,
  X,
  Sparkles,
  ShoppingBag
} from 'lucide-react';

export const MarketplacePage = () => {
  const { products, categories } = useProducts();
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL search query / category support
  const urlSearch = searchParams.get('search') || '';
  const urlCategory = searchParams.get('category') || 'all';

  const [search, setSearch] = useState(urlSearch);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [organicOnly, setOrganicOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState('featured');
  const [toastMessage, setToastMessage] = useState('');

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.farmerCity.toLowerCase().includes(search.toLowerCase()) ||
          p.farmerName.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
          selectedCategory === 'all' || p.categoryId === parseInt(selectedCategory, 10);

        const matchesOrganic = !organicOnly || p.isOrganic;
        const matchesPrice = p.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesOrganic && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // default featured
      });
  }, [products, search, selectedCategory, organicOnly, maxPrice, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product, product.minOrder || 1);
    setToastMessage(`Added ${product.minOrder || 1} ${product.unit} of "${product.title}" to cart!`);
    setTimeout(() => setToastMessage(''), 2500);
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setOrganicOnly(false);
    setMaxPrice(2000);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-xl flex items-center space-x-2 text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Marketplace Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Agricultural Marketplace</h1>
              <p className="text-sm text-slate-500 mt-1">
                Explore unadulterated farm produce listed directly by verified growers.
              </p>
            </div>

            {/* Live Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search crops, farmers, city..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Chips Bar */}
          <div className="flex items-center space-x-2 overflow-x-auto py-4 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300'
              }`}
            >
              All Produce ({products.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id.toString())}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === c.id.toString()
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Layout: Sidebar Filter & Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filter Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-6 sticky top-24">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-bold text-sm text-slate-900 flex items-center space-x-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                  <span>Filter Catalog</span>
                </span>
                <button
                  onClick={clearFilters}
                  className="text-xs font-semibold text-slate-400 hover:text-emerald-600"
                >
                  Reset
                </button>
              </div>

              {/* Organic Switch */}
              <div>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-bold text-slate-700">100% Organic Certified</span>
                  <input
                    type="checkbox"
                    checked={organicOnly}
                    onChange={(e) => setOrganicOnly(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                </label>
              </div>

              {/* Price Range */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                  <span>Max Price / Unit</span>
                  <span className="text-emerald-700">Up to ₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="2000"
                  step="20"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-600"
                />
              </div>

              {/* Sort By */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">Sort Results By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="featured">Featured / Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Customer Rating</option>
                </select>
              </div>

              {/* Verified Direct Farm Guarantee */}
              <div className="bg-emerald-50/60 rounded-xl p-3 border border-emerald-100 text-[11px] text-emerald-800 space-y-1">
                <p className="font-bold">🌿 Direct Farm Guarantee</p>
                <p className="text-slate-600 leading-normal">
                  All items are weighed at harvest. Farmers pack using certified food-grade packaging.
                </p>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-4 px-1">
              <span>Showing <strong>{filteredProducts.length}</strong> farm listings</span>
              <span>Sorted by <strong className="capitalize">{sortBy.replace('-', ' ')}</strong></span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
                <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">No produce matches your filters</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try adjusting the maximum price slider or clear selected categories to see more crops.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    {/* Crop Image */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={prod.image}
                        alt={prod.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {prod.isOrganic && (
                        <span className="absolute top-3 left-3 bg-emerald-600/90 backdrop-blur-sm text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-sm">
                          Organic
                        </span>
                      )}
                      <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                        Available: {prod.stock} {prod.unit}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                          <span className="text-emerald-700 font-semibold">{prod.categoryName}</span>
                          <span className="flex items-center text-amber-500 font-bold">
                            <Star className="w-3.5 h-3.5 fill-current mr-0.5" />
                            {prod.rating}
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

                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-2 leading-relaxed">
                          {prod.description}
                        </p>
                      </div>

                      <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 block">Rate / {prod.unit}</span>
                          <span className="text-base font-black text-slate-900">₹{prod.price.toFixed(2)}</span>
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;

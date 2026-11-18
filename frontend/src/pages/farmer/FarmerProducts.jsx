import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  X,
  Upload,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export const FarmerProducts = () => {
  const { user } = useAuth();
  const { products, categories, addProduct, updateProduct, deleteProduct, toggleStatus } = useProducts();

  const myProducts = products.filter(p => p.farmerId === (user?.id || 1));

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [feedback, setFeedback] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    categoryId: 1,
    price: '',
    unit: 'kg',
    stock: '',
    minOrder: '1',
    harvestDate: new Date().toISOString().split('T')[0],
    isOrganic: true,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    description: ''
  });

  const handleOpenAddModal = () => {
    setFormData({
      title: '',
      categoryId: 1,
      price: '',
      unit: 'kg',
      stock: '',
      minOrder: '1',
      harvestDate: new Date().toISOString().split('T')[0],
      isOrganic: true,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
      description: ''
    });
    setEditingProduct(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (prod) => {
    setEditingProduct(prod);
    setFormData({
      title: prod.title,
      categoryId: prod.categoryId,
      price: prod.price.toString(),
      unit: prod.unit,
      stock: prod.stock.toString(),
      minOrder: prod.minOrder.toString(),
      harvestDate: prod.harvestDate || new Date().toISOString().split('T')[0],
      isOrganic: prod.isOrganic,
      image: prod.image,
      description: prod.description
    });
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cat = categories.find(c => c.id === parseInt(formData.categoryId, 10));

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...formData,
        categoryId: parseInt(formData.categoryId, 10),
        categoryName: cat?.name || 'Fresh Vegetables',
        price: parseFloat(formData.price),
        stock: parseFloat(formData.stock),
        minOrder: parseFloat(formData.minOrder)
      });
      setFeedback('Product updated successfully!');
    } else {
      addProduct({
        ...formData,
        farmerId: user?.id || 1,
        farmerName: user?.fullName || 'Rameshwar Patil',
        farmName: user?.farmName || 'Green Valley Organics',
        farmerCity: user?.city || 'Nashik',
        categoryId: parseInt(formData.categoryId, 10),
        categoryName: cat?.name || 'Fresh Vegetables'
      });
      setFeedback('New crop successfully listed on Agri Connect marketplace!');
    }

    setIsAddModalOpen(false);
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleDelete = (id) => {
    deleteProduct(id);
    setDeleteConfirmId(null);
    setFeedback('Product removed from catalog.');
    setTimeout(() => setFeedback(''), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      {/* Toast Alert */}
      {feedback && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-xl flex items-center space-x-2 text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <Link
              to="/farmer/dashboard"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-emerald-600 mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Farmer Dashboard</span>
            </Link>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Crop Inventory Management</h1>
            <p className="text-xs text-slate-500">
              List fresh harvests, adjust real-time stock levels, and set fair farm-gate pricing.
            </p>
          </div>

          <button
            onClick={handleOpenAddModal}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md shadow-emerald-600/30 flex items-center space-x-2 transition-all self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>List New Crop</span>
          </button>
        </div>

        {/* Crops Table */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-base text-slate-900">Your Active Offerings ({myProducts.length})</h2>
            <span className="text-xs font-semibold text-slate-400">Directly visible to all buyers</span>
          </div>

          {myProducts.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="text-sm font-bold text-slate-700">No crops listed yet.</p>
              <p className="text-xs text-slate-400">Click the button above to add your first farm harvest.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                  <tr>
                    <th className="py-3.5 px-6">Produce</th>
                    <th className="py-3.5 px-6">Category</th>
                    <th className="py-3.5 px-6">Price</th>
                    <th className="py-3.5 px-6">Current Stock</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {myProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <img src={p.image} alt={p.title} className="w-12 h-12 rounded-xl object-cover bg-slate-100" />
                          <div>
                            <p className="font-bold text-slate-900">{p.title}</p>
                            <p className="text-[10px] text-slate-400">Harvest: {p.harvestDate}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-semibold">{p.categoryName}</td>
                      <td className="py-4 px-6 font-bold text-slate-900">
                        ₹{p.price.toFixed(2)} / {p.unit}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`font-bold ${p.stock < 100 ? 'text-amber-600' : 'text-slate-800'}`}>
                          {p.stock} {p.unit}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <button
                          onClick={() => toggleStatus(p.id)}
                          title="Click to toggle availability"
                        >
                          <StatusBadge status={p.status} />
                        </button>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Edit Listing"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(p.id)}
                            className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Listing"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Crop Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-black text-lg text-slate-900">
                {editingProduct ? 'Edit Crop Details' : 'List New Farm Harvest'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Crop Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Farm Fresh Shimla Red Apples"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Produce Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Measurement Unit</label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  >
                    <option value="kg">Kilogram (kg)</option>
                    <option value="quintal">Quintal (100 kg)</option>
                    <option value="crate">Crate</option>
                    <option value="ton">Metric Ton</option>
                    <option value="piece">Piece / Bunch</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Price (₹/unit)</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Available Stock</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Min Order</label>
                  <input
                    type="number"
                    required
                    value={formData.minOrder}
                    onChange={(e) => setFormData({ ...formData, minOrder: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Harvest Date</label>
                <input
                  type="date"
                  value={formData.harvestDate}
                  onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Crop Image URL</label>
                <input
                  type="url"
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Produce Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe soil, cultivation method, freshness..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isOrganic}
                    onChange={(e) => setFormData({ ...formData, isOrganic: e.target.checked })}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <span className="font-bold text-slate-700">Certified Organic Produce (No synthetic chemicals)</span>
                </label>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/30"
                >
                  {editingProduct ? 'Save Changes' : 'Publish Crop Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-xl">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
            <h3 className="font-bold text-base text-slate-900">Remove Crop Listing?</h3>
            <p className="text-xs text-slate-500">
              This action will delist the product from the public marketplace. Existing orders won't be affected.
            </p>
            <div className="flex items-center justify-center space-x-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-xs text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl bg-red-600 text-white font-bold text-xs shadow-md shadow-red-600/30"
              >
                Delete Crop
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerProducts;

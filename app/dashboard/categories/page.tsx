'use client';

import { useState, useEffect } from 'react';
import api from '@/app/lib/axios';
import { FiPlus, FiTrash2, FiTag } from 'react-icons/fi';

interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch (error) {
      console.error("Gagal mengambil kategori", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);

    try {
      const response = await api.post('/categories', { name, type });
      if (response.data.success) {
        setName('');
        fetchCategories(); 
      }
    } catch (error) {
      console.error("Gagal menambah kategori", error);
      alert('Gagal menambah kategori');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus kategori ini?')) return;
    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (error) {
      console.error("Gagal menghapus kategori", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 transition-colors duration-300">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Categories</h1>
        <p className="text-gray-400 text-sm">Kelola daftar kategori untuk transaksi keuanganmu.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Form Tambah Kategori */}
        <div className="md:col-span-1 bg-[#12121A] border border-gray-800 rounded-2xl p-6 shadow-lg h-fit transition-colors duration-300">
          <h2 className="text-lg font-semibold text-white mb-4">Add New</h2>
          <form onSubmit={handleAddCategory} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Category Name</label>
              <input 
                type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g., Subscriptions"
                className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Type</label>
              <select 
                value={type} onChange={(e) => setType(e.target.value)}
                className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition appearance-none"
              >
                <option value="expense" className="bg-[#12121A]">Expense</option>
                <option value="income" className="bg-[#12121A]">Income</option>
              </select>
            </div>
            <button 
              type="submit" disabled={loading}
              className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium py-2.5 rounded-lg transition"
            >
              <FiPlus /> {loading ? 'Saving...' : 'Add Category'}
            </button>
          </form>
        </div>

        {/* Daftar Kategori */}
        <div className="md:col-span-2 bg-[#12121A] border border-gray-800 rounded-2xl p-6 shadow-lg transition-colors duration-300">
          <h2 className="text-lg font-semibold text-white mb-4">Your Categories</h2>
          <div className="space-y-3">
            {categories.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-8">Belum ada kategori. Silakan tambah baru.</p>
            ) : (
              categories.map(cat => (
                <div key={cat.id} className="flex items-center justify-between p-4 bg-[#1A1A24] border border-gray-800 rounded-xl group transition hover:border-gray-600">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${cat.type === 'income' ? 'bg-purple-500/10 text-purple-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                      <FiTag size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{cat.name}</h4>
                      <p className="text-xs text-gray-400 capitalize">{cat.type}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(cat.id)}
                    className="text-gray-400 hover:text-red-500 transition p-1"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
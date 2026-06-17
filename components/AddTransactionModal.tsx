'use client';

import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import api from '@/app/lib/axios';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void; 
}

interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
}

export default function AddTransactionModal({ isOpen, onClose, onSuccess }: ModalProps) {
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [dbCategories, setDbCategories] = useState<Category[]>([]);

  useEffect(() => {
    if (isOpen) {
      const fetchCategories = async () => {
        try {
          const response = await api.get('/categories');
          if (response.data.success) {
            setDbCategories(response.data.data);
          }
        } catch (error) {
          console.error("Gagal mengambil data kategori:", error);
        }
      };
      fetchCategories();
    }
  }, [isOpen]);

  const filteredCategories = dbCategories.filter(c => c.type === type);

  useEffect(() => {
    if (filteredCategories.length > 0) {
      setCategory(filteredCategories[0].name);
    } else {
      setCategory('');
    }
  }, [type, dbCategories]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount || !date || !category) return alert('Pastikan semua kolom terisi (termasuk kategori). Jika belum punya kategori, buat di menu Categories dulu.');

    setLoading(true);
    try {
      await api.post('/transactions', {
        title,
        amount: parseFloat(amount),
        type,
        category,
        date,
      });

      setTitle('');
      setAmount('');
      setDate('');
      
      if (onSuccess) onSuccess(); 
      onClose(); 
    } catch (error) {
      console.error("Gagal menyimpan transaksi:", error);
      alert('Gagal menyimpan data ke server.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="absolute inset-0" onClick={onClose}></div>
      
      <div className="bg-[#12121A] border border-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative z-10 transition-colors duration-300">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Add Transaction</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition focus:outline-none">
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex p-1 bg-[#1A1A24] rounded-lg border border-gray-800">
            <button type="button" onClick={() => setType('expense')} className={`flex-1 py-2 text-sm font-medium rounded-md transition focus:outline-none ${type === 'expense' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'text-gray-400 hover:text-gray-200'}`}>Expense</button>
            <button type="button" onClick={() => setType('income')} className={`flex-1 py-2 text-sm font-medium rounded-md transition focus:outline-none ${type === 'income' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'text-gray-400 hover:text-gray-200'}`}>Income</button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
              <input type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition font-mono" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
            <input type="text" placeholder="e.g., Whole Foods Market" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition">
                {filteredCategories.length === 0 ? (
                  <option value="" disabled className="bg-[#12121A] text-white">Belum ada kategori</option>
                ) : (
                  filteredCategories.map(cat => (
                    <option key={cat.id} value={cat.name} className="bg-[#12121A] text-white">{cat.name}</option>
                  ))
                )}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition [color-scheme:dark]" />
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-bold py-3.5 rounded-lg transition shadow-lg focus:outline-none">
              {loading ? 'Saving...' : 'Save Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
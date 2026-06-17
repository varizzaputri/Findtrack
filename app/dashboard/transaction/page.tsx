'use client';

import { useState, useEffect } from 'react'; 
import { FiDownload, FiPlus, FiFilter, FiRefreshCw, FiTrash2, FiShoppingCart, FiDollarSign, FiBriefcase, FiCoffee, FiActivity } from 'react-icons/fi';
import AddTransactionModal from '@/components/AddTransactionModal'; 
import api from '@/app/lib/axios';
import { useSearchParams } from 'next/navigation';

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

export default function TransactionsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState('');
  const [month, setMonth] = useState('');

  const searchParams = useSearchParams();
  const querySearch = searchParams.get('search') || '';

  // Synchronize URL query parameter with the search state
  useEffect(() => {
    if (querySearch) {
      setSearch(querySearch);
    }
  }, [querySearch]);

  const getIcon = (category: string) => {
    switch (category) {
      case 'Food & Dining': return FiCoffee;
      case 'Groceries': return FiShoppingCart;
      case 'Transportation': return FiBriefcase;
      case 'Salary': case 'Freelance': return FiDollarSign;
      default: return FiActivity;
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/transactions', {
        params: { search, month } 
      });
      if (response.data.success) {
        setTransactions(response.data.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah kamu yakin ingin menghapus transaksi ini?')) return;
    try {
      const response = await api.delete(`/transactions/${id}`);
      if (response.data.success) {
        fetchTransactions(); 
      }
    } catch (error) {
      console.error("Gagal menghapus data:", error);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await api.get('/transactions/export/csv', {
        responseType: 'blob',
      });
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'transactions.csv');
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    } catch (error) {
      console.error("Gagal mengekspor CSV:", error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [search, month]);

  return (
    <div className="max-w-6xl mx-auto transition-colors duration-300">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Transactions</h1>
          <p className="text-gray-400 text-sm">Monitor and manage your financial activity</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-[#1A1A24] hover:opacity-80 border border-gray-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition"
          >
            <FiDownload size={16} /> Export CSV
          </button>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition shadow-lg shadow-blue-900/20"
          >
            <FiPlus size={16} /> Add Transaction
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#12121A] border border-gray-800 rounded-xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4 transition-colors duration-300">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <input 
            type="text"
            placeholder="Search descriptions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#1A1A24] text-sm text-white placeholder-gray-500 border border-gray-800 rounded-lg px-4 py-2 w-full md:w-64 focus:outline-none focus:border-blue-500"
          />

          <input 
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="bg-[#1A1A24] text-sm text-white border border-gray-800 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 [color-scheme:dark]"
          />
        </div>

        <div className="flex items-center gap-2 text-gray-400">
          <button onClick={fetchTransactions} className="p-2 hover:text-white hover:bg-gray-800/50 rounded-lg transition">
            <FiRefreshCw size={18} />
          </button>
        </div>
      </div>

      {/* Table Data */}
      <div className="bg-[#12121A] border border-gray-800 rounded-xl overflow-hidden transition-colors duration-300">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase tracking-wider bg-[#0D0D12]/50">
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-right">Amount</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {transactions.length === 0 ? (
              <tr key="empty">
                <td colSpan={5} className="px-6 py-10 text-center text-gray-500 text-sm">Belum ada transaksi ditemukan.</td>
              </tr>
            ) : (
              transactions.map((trx) => {
                const IconComponent = getIcon(trx.category);
                return (
                  <tr key={trx.id} className="hover:bg-gray-800/20 transition group">
                    <td className="px-6 py-4 text-sm text-white whitespace-nowrap font-mono">{trx.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#1A1A24] border border-gray-800 text-gray-400">
                          <IconComponent size={16} />
                        </div>
                        <span className="text-sm font-medium text-white">{trx.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${trx.type === 'income' ? 'text-purple-400 bg-purple-400/10' : 'text-emerald-400 bg-emerald-400/10'}`}>
                        {trx.category}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right text-sm font-bold tracking-wide font-mono ${trx.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                      {trx.type === 'income' ? '+' : '-'}${trx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => handleDelete(trx.id)}
                        className="text-gray-400 hover:text-red-500 transition p-1"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchTransactions} 
      />

    </div>
  );
}
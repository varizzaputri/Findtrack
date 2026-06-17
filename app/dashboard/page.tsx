'use client';

import { useEffect, useState } from 'react';
import api from '@/app/lib/axios';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // Ambil data dari API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/transactions');
        if (response.data.success) {
          setTransactions(response.data.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data dashboard:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + parseFloat(curr.amount.toString()), 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + parseFloat(curr.amount.toString()), 0);
  const totalBalance = totalIncome - totalExpense;

  const expenseByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc: any, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + parseFloat(curr.amount.toString());
      return acc;
    }, {});

  const pieData = Object.keys(expenseByCategory).map(key => ({
    name: key,
    value: expenseByCategory[key]
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f43f5e', '#8b5cf6', '#f59e0b', '#06b6d4', '#64748b'];

  const barData = [
    { name: 'Income', amount: totalIncome, fill: '#10b981' }, 
    { name: 'Expense', amount: totalExpense, fill: '#f43f5e' } 
  ];

  if (loading) return <div className="text-gray-400 p-8 animate-pulse">Loading dashboard data...</div>;

  return (
    <div className="space-y-8 max-w-7xl mx-auto transition-colors duration-300">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Financial Overview</h1>
        <p className="text-gray-400 text-sm">Visualisasi cerdas dari aktivitas keuanganmu.</p>
      </div>
      
      {/* Kartu Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#12121A] border border-gray-800 p-6 rounded-2xl shadow-lg relative overflow-hidden transition-colors duration-300">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Total Balance</h3>
            <p className="text-4xl font-bold text-white font-mono">${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
        </div>
        <div className="bg-[#12121A] border border-gray-800 p-6 rounded-2xl shadow-lg relative overflow-hidden transition-colors duration-300">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Total Income</h3>
            <p className="text-3xl font-bold text-emerald-500 font-mono">+${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
        <div className="bg-[#12121A] border border-gray-800 p-6 rounded-2xl shadow-lg relative overflow-hidden transition-colors duration-300">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Total Expenses</h3>
            <p className="text-3xl font-bold text-rose-500 font-mono">-${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
      </div>

      {/* Area Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pie Chart: Pengeluaran per Kategori */}
        <div className="bg-[#12121A] border border-gray-800 p-6 rounded-2xl shadow-lg transition-colors duration-300">
          <h3 className="text-lg font-semibold text-white mb-6">Expenses by Category</h3>
          {pieData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-gray-400 text-sm">Belum ada data pengeluaran.</div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#12121A', borderColor: '#1f2937', borderRadius: '8px', color: '#ffffff' }}
                    itemStyle={{ color: '#ffffff' }}
                    formatter={(value: any) => `$${Number(value).toLocaleString('en-US')}`}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Bar Chart: Pemasukan vs Pengeluaran */}
        <div className="bg-[#12121A] border border-gray-800 p-6 rounded-2xl shadow-lg transition-colors duration-300">
          <h3 className="text-lg font-semibold text-white mb-6">Cash Flow</h3>
          {(totalIncome === 0 && totalExpense === 0) ? (
            <div className="h-64 flex items-center justify-center text-gray-400 text-sm">Belum ada data transaksi.</div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    cursor={{ fill: '#1A1A24', opacity: 0.1 }}
                    contentStyle={{ backgroundColor: '#12121A', borderColor: '#1f2937', borderRadius: '8px', color: '#ffffff' }}
                    formatter={(value: any) => `$${Number(value).toLocaleString('en-US')}`}
                  />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={60}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
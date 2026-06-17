'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FiGrid, FiList, FiFolder, FiSettings, FiHelpCircle, FiLogOut } from 'react-icons/fi';
import api from '@/app/lib/axios';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: FiGrid },
    { name: 'Transactions', href: '/dashboard/transaction', icon: FiList },
    { name: 'Categories', href: '/dashboard/categories', icon: FiFolder },
    { name: 'Settings', href: '/dashboard/settings', icon: FiSettings },
  ];

  const handleLogout = async () => {
    try {
      await api.post('/logout'); 
    } catch (error) {
      console.error("Gagal logout dari server", error);
    } finally {
      localStorage.removeItem('token');
      router.push('/login');
    }
  };

  return (
    <aside className="w-64 bg-[#12121A] border-r border-gray-800 flex flex-col h-screen fixed left-0 top-0 transition-colors duration-300">
      
      {/* Brand Logo */}
      <div className="p-8">
        <h1 className="text-2xl font-bold text-white tracking-wide">
          FinTrack <span className="text-blue-500">Pro</span>
        </h1>
        <p className="text-xs text-gray-400 mt-1">Premium Account</p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-2 mt-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-gray-800/80 text-white border border-gray-700/50 shadow-sm' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
              }`}
            >
              <item.icon size={18} className={isActive ? 'text-blue-500' : ''} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Bottom Actions */}
      <div className="p-6 border-t border-gray-800 space-y-3">
        <Link href="/dashboard/help" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white transition">
          <FiHelpCircle size={18} /> Help Center
        </Link>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800/30 transition text-left focus:outline-none"
        >
          <FiLogOut size={18} /> Logout
        </button>
      </div>
      
    </aside>
  );
}
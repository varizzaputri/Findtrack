'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch, FiBell, FiHelpCircle, FiCheckCircle, FiSun, FiMoon, FiUser, FiSettings, FiLogOut } from 'react-icons/fi';
import api from '@/app/lib/axios';
import Link from 'next/link';

export default function Topbar() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // State untuk Dark/Light Mode (tetap ada tapi fungsionalitas visual dibatasi agar tetap all-dark)
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/user');
        if (response.data.success) {
          setUserName(response.data.data.name);
        }
      } catch (error) {
        console.error("Gagal mengambil data user di topbar", error);
      }
    };
    fetchUser();
  }, []);

  const toggleTheme = () => {
    // Mode visual dinonaktifkan / dipaksa dark mode demi keindahan "All Dark"
    setIsDarkMode(true);
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim() !== '') {
      router.push(`/dashboard/transaction?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const notifications = [
    { id: 1, text: 'Koneksi database MySQL berhasil dioptimalkan.', time: 'Baru saja' },
    { id: 2, text: 'Sistem otentikasi Hash Bcrypt aktif sepenuhnya.', time: '1 hari yang lalu' },
  ];

  return (
    <header className="h-20 border-b border-gray-800 flex items-center justify-between px-8 sticky top-0 bg-[#0A0A0F]/80 backdrop-blur-md z-30 transition-colors duration-300">
      
      <h2 className="text-xl font-bold text-white tracking-wide">
        FinTrack <span className="text-blue-500">Workspace</span>
      </h2>

      <div className="flex items-center gap-6">
        
        {/* Search Bar Global */}
        <div className="relative hidden md:block">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input
            type="text"
            placeholder="Search transactions (Press Enter)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-[#1A1A24] text-xs text-white placeholder-gray-500 border border-gray-700 rounded-full pl-10 pr-4 py-2.5 w-80 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        <div className="flex items-center gap-4 text-gray-400 relative">
          
          {/* Tombol Dark/Light Mode */}
          <button onClick={toggleTheme} className="hover:text-white transition p-1.5 rounded-lg hover:bg-gray-800/30 focus:outline-none">
            <FiSun size={18} />
          </button>

          {/* Lonceng Notifikasi */}
          <button onClick={() => setShowNotifications(!showNotifications)} className="hover:text-white transition relative p-1.5 rounded-lg hover:bg-gray-800/30 focus:outline-none">
            <FiBell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>

          {/* Popup Notifikasi */}
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)}></div>
              <div className="absolute right-12 top-12 w-80 bg-[#12121A] border border-gray-800 rounded-xl p-4 shadow-2xl z-20 space-y-3">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Notifications</h4>
                <div className="divide-y divide-gray-800">
                  {notifications.map(n => (
                    <div key={n.id} className="py-2 flex gap-3">
                      <FiCheckCircle className="text-blue-500 mt-0.5" size={14} />
                      <div>
                        <p className="text-xs text-white">{n.text}</p>
                        <span className="text-[10px] text-gray-500">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="h-6 w-[1px] bg-gray-800 hidden sm:block"></div>

          {/* Avatar Profile Clickable */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-3 hover:opacity-80 transition cursor-pointer focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 border border-blue-500/30 flex items-center justify-center text-white font-bold text-xs shadow-lg">
                {getInitials(userName)}
              </div>
              <span className="text-xs font-medium text-gray-400 hidden sm:block max-w-[100px] truncate">
                {userName || 'Loading...'}
              </span>
            </button>

            {/* Dropdown Menu Profile */}
            {showProfileMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)}></div>
                <div className="absolute right-0 top-12 w-48 bg-[#12121A] border border-gray-800 rounded-xl py-2 shadow-2xl z-20">
                  <div className="px-4 py-2 border-b border-gray-800 mb-2">
                    <p className="text-xs text-gray-500">Signed in as</p>
                    <p className="text-sm font-medium text-white truncate">{userName}</p>
                  </div>
                  
                  <Link href="/dashboard/settings" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#1A1A24] transition">
                    <FiSettings size={16} /> Settings
                  </Link>
                  <Link href="/dashboard/help" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#1A1A24] transition">
                    <FiHelpCircle size={16} /> Help Center
                  </Link>
                  
                  <div className="h-[1px] bg-gray-800 my-2"></div>
                  
                  <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:text-red-400 hover:bg-red-500/10 transition w-full text-left focus:outline-none">
                    <FiLogOut size={16} /> Logout
                  </button>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
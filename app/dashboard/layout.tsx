'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Cek apakah ada token di localStorage
    const token = localStorage.getItem('token');
    
    if (!token) {
      // Jika tidak ada token, tendang ke halaman login
      router.push('/login');
    } else {
      // Jika ada, izinkan render komponen
      setIsAuthenticated(true);
    }
  }, [router]);

  // Selama belum dipastikan aman, jangan render UI dashboard
  if (!isAuthenticated) {
    return <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex font-sans">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
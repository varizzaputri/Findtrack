'use client';

import { useState, useEffect } from 'react';
import api from '@/app/lib/axios';
import { FiUser, FiMail, FiLock, FiSave, FiShield } from 'react-icons/fi';

export default function SettingsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMsg, setProfileMsg] = useState({ text: '', type: '' });

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/user');
        if (response.data.success) {
          setName(response.data.data.name);
          setEmail(response.data.data.email);
        }
      } catch (error) {
        console.error("Gagal mengambil profil", error);
      }
    };
    fetchUser();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMsg({ text: '', type: '' });

    try {
      const response = await api.put('/profile', { name, email });
      setProfileMsg({ text: response.data.message, type: 'success' });
    } catch (err: any) {
      setProfileMsg({ text: err.response?.data?.message || 'Gagal update profil', type: 'error' });
    } finally {
      setProfileLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordLoading(true);
    setPasswordMsg({ text: '', type: '' });

    try {
      const response = await api.put('/profile/password', { current_password: currentPassword, new_password: newPassword });
      setPasswordMsg({ text: response.data.message, type: 'success' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      setPasswordMsg({ text: err.response?.data?.message || 'Gagal mengganti password', type: 'error' });
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 transition-colors duration-300">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Settings</h1>
        <p className="text-gray-400 text-sm">Manage your personal information and security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Form Profil */}
        <div className="bg-[#12121A] border border-gray-800 rounded-2xl p-6 shadow-lg transition-colors duration-300">
          <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
            <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg"><FiUser size={20} /></div>
            <h2 className="text-xl font-semibold text-white">Personal Info</h2>
          </div>

          {profileMsg.text && (
            <div className={`p-3 rounded-lg text-sm mb-4 ${profileMsg.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
              {profileMsg.text}
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required
                  className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition" />
              </div>
            </div>
            <button type="submit" disabled={profileLoading} className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition mt-2">
              <FiSave /> {profileLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Form Keamanan (Password) */}
        <div className="bg-[#12121A] border border-gray-800 rounded-2xl p-6 shadow-lg transition-colors duration-300">
          <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
            <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg"><FiShield size={20} /></div>
            <h2 className="text-xl font-semibold text-white">Security</h2>
          </div>

          {passwordMsg.text && (
            <div className={`p-3 rounded-lg text-sm mb-4 ${passwordMsg.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
              {passwordMsg.text}
            </div>
          )}

          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Current Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required placeholder="••••••••"
                  className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">New Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required placeholder="Minimal 8 karakter"
                  className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition" />
              </div>
            </div>
            <button type="submit" disabled={passwordLoading} className="flex items-center justify-center gap-2 w-full bg-[#1A1A24] hover:opacity-90 border border-gray-800 text-white font-medium py-3 rounded-lg transition mt-2">
              <FiSave /> {passwordLoading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
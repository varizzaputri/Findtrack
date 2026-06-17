'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import api from '@/app/lib/axios';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/register', {
        name,
        email,
        password,
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.access_token);
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Terjadi kesalahan saat mendaftar.');
    } finally {
      setLoading(false);
    }
  };

  const handleCredentialResponse = async (response: any) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/login/google', {
        id_token: response.credential,
      });

      if (res.data.success) {
        localStorage.setItem('token', res.data.access_token);
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Google Sign-In failed.');
    } finally {
      setLoading(false);
    }
  };

  const initGoogle = () => {
    if (typeof window !== 'undefined' && (window as any).google) {
      (window as any).google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || 'your-google-client-id.apps.googleusercontent.com',
        callback: handleCredentialResponse,
      });
      (window as any).google.accounts.id.renderButton(
        document.getElementById('google-signup-button'),
        { 
          theme: 'filled_dark', 
          size: 'large', 
          type: 'standard', 
          shape: 'rectangular', 
          text: 'signup_with', 
          width: '382', 
          logo_alignment: 'left' 
        }
      );
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).google) {
      initGoogle();
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0F] p-4 relative overflow-hidden">
      <Script 
        src="https://accounts.google.com/gsi/client" 
        onLoad={initGoogle}
        strategy="afterInteractive"
      />

      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]"></div>

      <div className="bg-[#12121A] border border-gray-800 rounded-2xl w-full max-w-md p-8 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white tracking-wide mb-2">
            FinTrack <span className="text-blue-500">Pro</span>
          </h1>
          <p className="text-gray-400 text-sm">Create your premium account</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-sm p-3 rounded-lg mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" required
                value={name} onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="email" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@example.com"
                className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="password" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#1A1A24] border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-bold py-3.5 rounded-lg transition shadow-[0_0_20px_rgba(37,99,235,0.2)] mt-2"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="h-[1px] bg-gray-800 flex-1"></div>
          <span className="text-xs text-gray-500 uppercase tracking-wider">or</span>
          <div className="h-[1px] bg-gray-800 flex-1"></div>
        </div>

        <div className="w-full flex justify-center">
          <div id="google-signup-button" className="w-full"></div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account? <Link href="/login" className="text-blue-400 hover:text-blue-300 transition">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
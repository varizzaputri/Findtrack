'use client';

import Link from 'next/link';
import { FiGrid, FiActivity, FiArrowRight, FiShield, FiCpu, FiCheck, FiGithub } from 'react-icons/fi';

export default function LandingPage() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D12] text-white flex flex-col font-sans relative overflow-x-hidden">
      
      {/* Background Glow Effects */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute top-[800px] right-[-200px] w-[600px] h-[600px] bg-purple-600/5 blur-[180px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute bottom-[200px] left-[-200px] w-[600px] h-[600px] bg-blue-600/5 blur-[180px] rounded-full pointer-events-none -z-10"></div>

      {/* Navbar Landing Page */}
      <nav className="border-b border-white/5 sticky top-0 bg-[#0D0D12]/80 backdrop-blur-md z-50">
        <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-7xl mx-auto w-full">
          <div className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="p-1.5 bg-blue-600 rounded-lg text-white"><FiActivity size={18} /></span>
            FinTrack <span className="text-blue-500">Pro</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <button onClick={() => handleScrollTo('features')} className="hover:text-white transition cursor-pointer">Features</button>
            <button onClick={() => handleScrollTo('process')} className="hover:text-white transition cursor-pointer">How It Works</button>
            <button onClick={() => handleScrollTo('pricing')} className="hover:text-white transition cursor-pointer">Pricing</button>
            <Link href="/login" className="hover:text-white transition">Sign In</Link>
          </div>
          <Link 
            href="/login" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-lg shadow-blue-500/20"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 mt-20 max-w-5xl mx-auto z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Now supporting secure Google Authentication
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          Master Your Finances with <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Absolute Precision</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-gray-400 max-w-3xl text-lg md:text-xl mb-12 leading-relaxed">
          The precision-engineered dashboard designed for those who demand clarity. Track every expense, inspect real-time visual cash flow indicators, and manage custom categories on our secure platform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-24">
          <Link 
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition shadow-[0_0_30px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2"
          >
            Start Your Free Trial <FiArrowRight />
          </Link>
          <Link 
            href="/login" 
            className="bg-white/5 border border-white/10 hover:border-white/20 text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            Watch Dashboard Demo
          </Link>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-24 border-t border-white/5 bg-[#0A0A0F]/30 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Engineered for Wealth Management</h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">Explore the features designed to give you complete ownership of your transactional flow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#12121A] border border-gray-800 p-8 rounded-2xl flex flex-col gap-4 hover:border-gray-700 transition duration-300">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl w-fit"><FiGrid size={24} /></div>
              <h3 className="text-xl font-bold">Smart Categorization</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Organize your income and expenses under flexible categories that you can create, modify, and delete dynamically to fit your needs.</p>
            </div>
            {/* Feature 2 */}
            <div className="bg-[#12121A] border border-gray-800 p-8 rounded-2xl flex flex-col gap-4 hover:border-gray-700 transition duration-300">
              <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl w-fit"><FiActivity size={24} /></div>
              <h3 className="text-xl font-bold">Interactive Visualization</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Check real-time chart projections (Pie Chart & Bar Chart) to understand exactly where your funds flow and optimize your budgeting.</p>
            </div>
            {/* Feature 3 */}
            <div className="bg-[#12121A] border border-gray-800 p-8 rounded-2xl flex flex-col gap-4 hover:border-gray-700 transition duration-300">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl w-fit"><FiShield size={24} /></div>
              <h3 className="text-xl font-bold">Precision Audits & Security</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Secure data pipelines with token-based Laravel Sanctum headers, quick CSV spreadsheet exports, and secure passwords backed by BCrypt.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="process" className="py-24 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simplicity in Three Steps</h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">Getting started is instantaneous. Here is how your Fintrack workflow takes off.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center gap-4 relative">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-lg shadow-lg">1</div>
              <h4 className="text-lg font-bold">Create Account</h4>
              <p className="text-sm text-gray-400 max-w-xs leading-relaxed">Sign up instantly with your Google account or email credentials in seconds.</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center gap-4 relative">
              <div className="w-12 h-12 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-lg shadow-lg">2</div>
              <h4 className="text-lg font-bold">Log Transactions</h4>
              <p className="text-sm text-gray-400 max-w-xs leading-relaxed">Record transactions, select custom categories, and add dates seamlessly.</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center gap-4 relative">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-lg shadow-lg">3</div>
              <h4 className="text-lg font-bold">Visualize Cash Flow</h4>
              <p className="text-sm text-gray-400 max-w-xs leading-relaxed">Inspect auto-generated charts, export data to CSV, and analyze metrics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 border-t border-white/5 bg-[#0A0A0F]/30 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Straightforward Plans</h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">Get complete access to all tracking utilities without any hidden costs.</p>
          </div>

          <div className="max-w-md mx-auto bg-[#12121A] border border-blue-500/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
              Free Premium
            </div>
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-2">FinTrack Pro Basic</h3>
              <p className="text-sm text-gray-400">Everything you need for precise tracking.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-1">
              <span className="text-5xl font-extrabold text-white">$0</span>
              <span className="text-gray-400 text-sm">/ month</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <FiCheck className="text-blue-500" /> Unlimited Transactions
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <FiCheck className="text-blue-500" /> Dynamic Categories
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <FiCheck className="text-blue-500" /> Real-time Pie & Bar Charts
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <FiCheck className="text-blue-500" /> CSV Exports & BCrypt Security
              </li>
            </ul>
            <Link 
              href="/login" 
              className="w-full block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition shadow-lg shadow-blue-500/20"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="border-t border-white/5 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="p-1 bg-blue-600 rounded text-white"><FiActivity size={14} /></span>
            FinTrack <span className="text-blue-500">Pro</span>
          </div>
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} FinTrack Pro. Precision wealth tracking engine. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition flex items-center gap-1.5"><FiGithub /> Source</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
'use client';

import { useState } from 'react';
import { FiHelpCircle, FiChevronDown, FiChevronUp, FiBookOpen, FiTerminal, FiDatabase } from 'react-icons/fi';

export default function HelpCenterPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      q: "Bagaimana cara melakukan ekspor data ke file CSV?",
      a: "Anda cukup pergi ke menu 'Transactions' di sidebar kiri, lalu tekan tombol 'Export CSV' di bagian kanan atas layar. Jalur API backend Laravel akan otomatis mengompilasi seluruh baris transaksi Anda menjadi berkas spreadsheet (.csv) siap pakai."
    },
    {
      id: 2,
      q: "Apakah kata sandi akun saya aman di dalam database?",
      a: "Sangat aman. Aplikasi FinTrack Pro mengimplementasikan enkripsi hashing satu arah berstandar industri menggunakan algoritma Bcrypt via fungsi 'Hash::make()' di Laravel sebelum data diteruskan ke piringan database MySQL."
    },
    {
      id: 3,
      q: "Bagaimana cara menambahkan kategori kustom baru?",
      a: "Akses menu 'Categories' dari panel navigasi kiri. Masukkan nama kategori unik (misalnya: 'Subscription' atau 'Uang Lembur'), tentukan tipenya (Pemasukan atau Pengeluaran), kemudian klik 'Add Category'. Pilihan tersebut akan langsung muncul secara dinamis di form tambah transaksi Anda."
    },
    {
      id: 4,
      q: "Mengapa diagram grafik keuangan di Dashboard utama saya kosong?",
      a: "Komponen visualisasi (Pie Chart & Bar Chart) bekerja secara real-time mengevaluasi database Anda. Pastikan Anda sudah menginput minimal satu transaksi pengeluaran (Expense) dan satu transaksi pemasukan (Income) agar pembagian persentase grafik dapat dikalkulasi secara presisi."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 transition-colors duration-300">
      
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Help Center</h1>
        <p className="text-gray-400 text-sm">Pusat panduan operasional dan arsitektur teknis sistem FinTrack Pro.</p>
      </div>

      {/* Tiga Kartu Grid Informasi Utama */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#12121A] border border-gray-800 p-5 rounded-xl flex flex-col gap-3 transition-colors duration-300">
          <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-lg w-fit"><FiBookOpen size={20} /></div>
          <h3 className="font-semibold text-white text-sm">Dokumentasi Fitur</h3>
          <p className="text-xs text-gray-400 leading-relaxed">Pelajari alur modul keuangan mulai dari pencatatan neraca transaksi hingga pengelolaan manajemen kategori dinamis.</p>
        </div>
        <div className="bg-[#12121A] border border-gray-800 p-5 rounded-xl flex flex-col gap-3 transition-colors duration-300">
          <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg w-fit"><FiTerminal size={20} /></div>
          <h3 className="font-semibold text-white text-sm">Tech Stack Blueprint</h3>
          <p className="text-xs text-gray-400 leading-relaxed">Aplikasi berjalan di atas Next.js App Router (Frontend) yang terintegrasi penuh ke API Sanctum, Laravel 11, dan Relational MySQL (Backend).</p>
        </div>
        <div className="bg-[#12121A] border border-gray-800 p-5 rounded-xl flex flex-col gap-3 transition-colors duration-300">
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg w-fit"><FiDatabase size={20} /></div>
          <h3 className="font-semibold text-white text-sm">Lapisan Interceptor Keamanan</h3>
          <p className="text-xs text-gray-400 leading-relaxed">Seluruh pertukaran payload data diamankan menggunakan token Bearer terenkripsi yang disuntikkan otomatis ke dalam header Axios.</p>
        </div>
      </div>

      {/* Komponen Accordion FAQ */}
      <div className="bg-[#12121A] border border-gray-800 rounded-2xl p-6 shadow-lg transition-colors duration-300">
        <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <FiHelpCircle className="text-blue-500" /> Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="border-b border-gray-800 last:border-none pb-4 last:pb-0">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between text-left font-medium text-gray-200 hover:text-white transition py-2 text-sm focus:outline-none"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <FiChevronUp className="text-gray-500" /> : <FiChevronDown className="text-gray-500" />}
                </button>
                {isOpen && (
                  <p className="text-xs text-gray-400 leading-relaxed mt-2 bg-[#1A1A24]/40 p-3 rounded-lg border border-gray-800/50 animate-in fade-in slide-in-from-top-1 duration-150">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
    </div>
  );
}
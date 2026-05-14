"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon, Banknote, UserCircle, ShieldCheck, Globe, Zap } from "lucide-react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen transition-colors duration-500 dark:bg-zinc-950 bg-[#FDF6E3]">
      
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 border-b dark:border-zinc-800 border-orange-200 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-pink-600 rounded-lg">
              <Banknote className="text-white" size={20} />
            </div>
            <span className="font-bold text-lg dark:text-white text-zinc-900">Eleni Banking</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="flex items-center gap-2 dark:bg-zinc-900 bg-zinc-200 px-5 py-2.5 rounded-full text-sm font-bold dark:text-white text-zinc-900 hover:bg-pink-600 hover:text-white transition-all">
              <UserCircle size={18} />
              Staff Login
            </Link>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border dark:border-zinc-800 border-orange-200 text-pink-500 hover:rotate-12 transition-all"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Home Page Content */}
      <main className="flex flex-col items-center justify-center px-6 pt-40 pb-20 max-w-6xl mx-auto w-full">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-bold uppercase tracking-widest">
            Established 2026 • Addis Ababa
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900 leading-[1.1]">
            The Future of <br />
            <span className="bg-gradient-to-r from-pink-500 to-rose-400 bg-clip-text text-transparent">
              Digital Finance.
            </span>
          </h1>

          <p className="text-xl dark:text-zinc-400 text-zinc-600 max-w-3xl mx-auto leading-relaxed">
            Eleni Banking provides a world-class architectural foundation for secure, high-performance financial management. We bridge the gap between traditional reliability and modern digital speed.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <button className="px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-pink-900/20 transition-all transform hover:-translate-y-1">
              Open Private Account
            </button>
            <button className="px-8 py-4 dark:bg-zinc-900 bg-white dark:text-white text-zinc-900 border dark:border-zinc-800 border-orange-200 rounded-2xl font-bold text-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
              Learn More
            </button>
          </div>
        </div>

        {/* Core Values / Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full border-t dark:border-zinc-900 border-orange-200 pt-20">
          <div className="space-y-4">
            <ShieldCheck className="text-pink-500" size={32} />
            <h3 className="text-xl font-bold dark:text-white text-zinc-900">Institutional Security</h3>
            <p className="dark:text-zinc-500 text-zinc-500">Built with secure, unified architectural interfaces and rigorous KYC protocols to protect every asset.</p>
          </div>
          <div className="space-y-4">
            <Zap className="text-pink-500" size={32} />
            <h3 className="text-xl font-bold dark:text-white text-zinc-900">High-Performance</h3>
            <p className="dark:text-zinc-500 text-zinc-500">Real-time transaction processing and automated account maintenance designed for the modern economy.</p>
          </div>
          <div className="space-y-4">
            <Globe className="text-pink-500" size={32} />
            <h3 className="text-xl font-bold dark:text-white text-zinc-900">Global Reach</h3>
            <p className="dark:text-zinc-500 text-zinc-500">Rooted in Addis Ababa, serving as a gateway for international financial operations and inter-bank transfers.</p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t dark:border-zinc-900 border-orange-200 w-full flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 text-sm italic">
          <p>© 2026 Eleni Banking Architecture. Addis Ababa, Ethiopia.</p>
          <div className="flex gap-8 not-italic font-medium">
            <span className="hover:text-pink-500 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-pink-500 cursor-pointer">Terms of Service</span>
            <span className="hover:text-pink-500 cursor-pointer">Contact Us</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
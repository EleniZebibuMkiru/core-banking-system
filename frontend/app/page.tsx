"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon, Banknote, UserCircle, ShieldCheck, Globe, Zap, ArrowUpRight } from "lucide-react";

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
    <div className="min-h-screen transition-colors duration-700 dark:bg-[#09090b] bg-[#FDF6E3] selection:bg-pink-500/30 selection:text-pink-500">
      
      {/* Dynamic Background Mesh */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#F5F5DC]/5 blur-[120px] rounded-full delay-1000 animate-pulse" />
      </div>

      {/* Navigation Bar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 rounded-2xl border dark:border-zinc-800/50 border-orange-200/50 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-xl">
        <div className="px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-[#F5F5DC] dark:bg-white rounded-lg">
              <Banknote className="text-zinc-950" size={18} />
            </div>
            <span className="font-black text-sm uppercase tracking-widest dark:text-white text-zinc-900">
              Horizon <span className="text-pink-600">Core</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="flex items-center gap-2 group px-4 py-1.5 rounded-xl text-xs font-bold dark:text-zinc-400 text-zinc-600 hover:text-pink-500 transition-all">
              <UserCircle size={16} className="group-hover:rotate-12 transition-transform" />
              Staff Portal
            </Link>
            <div className="h-4 w-[1px] bg-zinc-800" />
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl hover:bg-zinc-500/10 text-pink-500 transition-all"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-52 pb-20">
        
        {/* Hero Section */}
        <div className="relative text-center space-y-8 mb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5DC]/10 border border-[#F5F5DC]/20 text-[#F5F5DC] text-[10px] font-black uppercase tracking-[0.3em]">
            Institutional Grade Core Architecture
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-[0.9] text-balance">
            The foundation of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b dark:from-white dark:to-zinc-600 from-zinc-900 to-zinc-500">
              digital liquidity.
            </span>
          </h1>

          <p className="text-lg md:text-xl dark:text-zinc-500 text-zinc-600 max-w-2xl mx-auto leading-relaxed font-medium">
            A world-class architectural framework for high-performance financial management. Engineered for security, rooted in Addis Ababa.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button className="group relative px-8 py-4 bg-white text-zinc-950 rounded-2xl font-black text-sm uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Open Institutional Account <ArrowUpRight size={18} />
              </span>
              <div className="absolute inset-0 bg-pink-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button className="px-8 py-4 dark:bg-zinc-900/50 bg-white/50 backdrop-blur-md dark:text-white text-zinc-900 border dark:border-zinc-800 border-orange-200 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-pink-500/50 transition-all">
              Architecture Docs
            </button>
          </div>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full border-t dark:border-zinc-900 border-orange-100 pt-20">
          <div className="p-8 rounded-[2rem] bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-sm space-y-4">
            <ShieldCheck className="text-pink-500" size={32} />
            <h3 className="text-xl font-bold dark:text-white text-zinc-900 uppercase tracking-tight">Institutional Security</h3>
            <p className="text-sm dark:text-zinc-500 text-zinc-500">Built with secure, unified architectural interfaces and rigorous KYC protocols to protect global assets.</p>
          </div>
          <div className="p-8 rounded-[2rem] bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-sm space-y-4">
            <Zap className="text-pink-500" size={32} />
            <h3 className="text-xl font-bold dark:text-white text-zinc-900 uppercase tracking-tight">System Performance</h3>
            <p className="text-sm dark:text-zinc-500 text-zinc-500">Real-time transaction processing and automated account maintenance designed for the modern economy.</p>
          </div>
          <div className="p-8 rounded-[2rem] bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-sm space-y-4">
            <Globe className="text-pink-500" size={32} />
            <h3 className="text-xl font-bold dark:text-white text-zinc-900 uppercase tracking-tight">Global Connectivity</h3>
            <p className="text-sm dark:text-zinc-500 text-zinc-500">A gateway for international financial operations and inter-bank transfers across East Africa.</p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t dark:border-zinc-900 border-orange-200 w-full flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2026 Horizon Core Systems • Addis Ababa, Ethiopia.</p>
          <div className="flex gap-8">
            <span className="hover:text-pink-500 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-pink-500 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-pink-500 cursor-pointer transition-colors">Contact</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
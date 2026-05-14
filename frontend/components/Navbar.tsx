"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon, Banknote, UserCircle } from 'lucide-react';

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);

  // Toggle theme by adding/removing class to the html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-zinc-800 bg-zinc-950/80 dark:bg-zinc-950/80 backdrop-blur-md transition-colors duration-300 light:bg-orange-50/80 light:border-orange-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-pink-600 rounded-lg group-hover:rotate-12 transition-transform">
            <Banknote className="text-white" size={20} />
          </div>
          <span className="font-bold text-lg dark:text-white light:text-zinc-900">
            Eleni Banking
          </span>
        </Link>

        {/* Links & Theme Toggle */}
        <div className="flex items-center gap-6">
          <Link href="/register" className="text-sm font-medium dark:text-zinc-400 dark:hover:text-pink-500 light:text-zinc-600 light:hover:text-pink-600 transition-colors">
            Registration
          </Link>
          <Link href="/login" className="flex items-center gap-2 bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-200 px-4 py-2 rounded-xl text-sm font-bold dark:text-white light:text-zinc-900 hover:bg-pink-600 hover:text-white transition-all">
            <UserCircle size={18} />
            Login
          </Link>

          {/* Theme Switcher Button */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-zinc-800 dark:bg-zinc-900 light:bg-orange-100 light:border-orange-200 text-pink-500 hover:scale-110 transition-all"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
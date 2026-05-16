"use client";
import React from 'react';
import { 
  UserPlus,
  ArrowRightLeft, ShieldCheck, Users, Landmark, BarChart3 
} from "lucide-react";

import Link from 'next/link';

export default function AdminMasterDashboard() {
  // The Admin sees everything, so we define all operational modules
  const modules = [
    { 
      title: "Executive Dashboard", 
      desc: "System-wide financial metrics and real-time data.", 
      icon: BarChart3, 
      href: "/dashboard",
      color: "text-blue-500" 
    },
    { 
      title: "Staff Management", 
      desc: "Register and manage Tellers, Managers, and Accountants.", 
      icon: Users, 
      href: "/admin/staff-registration",
      color: "text-pink-500" 
    },
    { 
      title: "Client Onboarding", 
      desc: "Register new individual or corporate bank clients.", 
      icon: UserPlus, 
      href: "/clients",
      color: "text-emerald-500" 
    },
    { 
      title: "Client Management", 
      desc: "Search client details by phone number or account number.", 
      icon: Users, 
      href: "/admin/client-management",
      color: "text-cyan-500" 
    },
    { 
      title: "Account Opening", 
      desc: "Link clients to savings, current, or fixed products.", 
      icon: Landmark, 
      href: "/accounts",
      color: "text-amber-500" 
    },
    { 
      title: "Transaction Center", 
      desc: "Process deposits, withdrawals, and inter-bank transfers.", 
      icon: ArrowRightLeft, 
      href: "/transactions",
      color: "text-purple-500" 
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 pt-24">
      <div className="max-w-7xl mx-auto mb-6 flex justify-end">
        <Link
          href="/"
          className="inline-flex items-center rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2 text-sm font-semibold text-white transition-all hover:border-pink-600 hover:bg-pink-600"
        >
          Logout
        </Link>
      </div>

      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck className="text-pink-600" size={24} />
          <span className="text-pink-600 font-bold uppercase tracking-widest text-xs">Administrator Portal</span>
        </div>
        <h1 className="text-4xl font-black tracking-tight">System Control Center</h1>
        <p className="text-zinc-500 mt-2">Welcome back, Admin. You have full access to the Core Banking modules.</p>
      </div>

      {/* The Master Bento Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, i) => (
          <Link 
            key={i} 
            href={module.href}
            className="group relative p-8 bg-zinc-900/50 border border-zinc-800 rounded-[2rem] hover:border-pink-600/50 hover:bg-zinc-900 transition-all duration-300 overflow-hidden"
          >
            {/* Background Glow Effect */}
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-pink-600/5 blur-[60px] group-hover:bg-pink-600/20 transition-all" />
            
            <module.icon className={`${module.color} mb-6 group-hover:scale-110 transition-transform duration-300`} size={32} />
            
            <h3 className="text-xl font-bold mb-2 group-hover:text-pink-500 transition-colors">
              {module.title}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              {module.desc}
            </p>
            
            <div className="mt-6 flex items-center text-xs font-bold text-zinc-400 group-hover:text-white transition-colors">
              ENTER MODULE <ArrowRightLeft size={14} className="ml-2" />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats Summary Footer */}
      <div className="max-w-7xl mx-auto mt-12 p-6 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl flex flex-wrap gap-12 items-center justify-center md:justify-start">
        <div>
            <p className="text-zinc-600 text-xs uppercase font-bold">System Status</p>
            <p className="text-emerald-500 font-mono text-sm">● Operational</p>
        </div>
        <div>
            <p className="text-zinc-600 text-xs uppercase font-bold">Branch</p>
            <p className="text-zinc-300 text-sm">Addis Ababa Main</p>
        </div>
        <div>
            <p className="text-zinc-600 text-xs uppercase font-bold">Active Staff</p>
            <p className="text-zinc-300 text-sm">12 Online</p>
        </div>
      </div>
    </div>
  );
}
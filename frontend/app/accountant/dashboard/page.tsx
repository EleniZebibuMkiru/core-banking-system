"use client";
import React from 'react';
import { UserPlus, Landmark, ArrowRightLeft } from "lucide-react";
import Link from 'next/link';

export default function AccountantDashboard() {
  const modules = [
    { 
      title: "Client Onboarding", 
      desc: "Register new individual or corporate bank clients.", 
      icon: UserPlus, 
      href: "/clients",
      color: "text-emerald-500" 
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
    }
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

      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-4xl font-black tracking-tight">Accountant Portal</h1>
        <p className="text-zinc-500 mt-2">Welcome, Accountant. You can register clients, open accounts, and process transactions.</p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, i) => (
          <Link 
            key={i} 
            href={module.href}
            className="group relative p-8 bg-zinc-900/50 border border-zinc-800 rounded-[2rem] hover:border-pink-600/50 hover:bg-zinc-900 transition-all duration-300 overflow-hidden"
          >
            <module.icon className={`${module.color} mb-6 group-hover:scale-110 transition-transform duration-300`} size={32} />
            <h3 className="text-xl font-bold mb-2 group-hover:text-pink-500 transition-colors">
              {module.title}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              {module.desc}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

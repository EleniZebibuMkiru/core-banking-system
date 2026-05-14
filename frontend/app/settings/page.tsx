"use client";
import { useState } from 'react';

export default function SystemSettings() {
  // Check if Admin
  if (localStorage.getItem('userRole') !== 'Admin') return <p>Access Denied</p>;

  return (
    <div className="p-10 bg-black min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-8 text-pink-500">System Control Panel</h1>
      
      <div className="grid grid-cols-2 gap-10">
        {/* Create Staff Member */}
        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <h2 className="text-xl mb-4 italic">Provision New Staff</h2>
          <form className="space-y-4">
            <input placeholder="Username" className="w-full bg-black p-3 rounded-xl border border-zinc-800" />
            <select className="w-full bg-black p-3 rounded-xl border border-zinc-800">
              <option value="Manager">Manager</option>
              <option value="Teller">Teller</option>
            </select>
            <button className="w-full bg-pink-600 py-3 rounded-xl font-bold">Create User</button>
          </form>
        </div>

        {/* Audit Log (Simulated) */}
        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 opacity-50">
          <h2 className="text-xl mb-4">System Audit Logs</h2>
          <p className="text-xs font-mono">[2026-05-08] Admin updated branch limits</p>
          <p className="text-xs font-mono">[2026-05-08] Teller-01 logged in</p>
        </div>
      </div>
    </div>
  );
}
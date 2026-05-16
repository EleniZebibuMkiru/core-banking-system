"use client";
import React, { useEffect, useState } from "react";
import { UserPlus, Trash2, ShieldCheck, Mail, Lock, Loader2 } from 'lucide-react';

interface Staff {
  UserId: number;
  FirstName: string;
  LastName: string;
  Username: string;
  Email: string;
  RoleId: number;
}

export default function StaffManagement() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [form, setForm] = useState({ 
    firstName: "", 
    lastName: "", 
    username: "", 
    email: "", 
    password: "", 
    roleId: "3", 
    branchId: "1" 
  });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/staff";

  // Fetch staff on load to verify data
  const fetchStaff = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setStaff(data.staff || []);
    } catch {
      console.error("Failed to fetch staff list");
    }
  };

  useEffect(() => {
    const loadStaff = async () => {
      await fetchStaff();
    };

    void loadStaff();
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: "", msg: "" });

    // Ensure we have the Admin ID from the session
    const adminId = localStorage.getItem('userId') || "1"; 

    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          ...form, 
          adminId: parseInt(adminId),
          branchId: parseInt(form.branchId)
        }),
      });
      
      const data = await res.json();

      if (data.success) {
        setStatus({ type: "success", msg: data.message });
        // Clear form
        setForm({ firstName: "", lastName: "", username: "", email: "", password: "", roleId: "3", branchId: "1" });
        // Refresh list to see the new staff member (and check for NULLs)
        fetchStaff();
      } else {
        setStatus({ type: "error", msg: data.message });
      }
    } catch {
      setStatus({ type: "error", msg: "Connection to backend failed." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (userId: number) => {
    const confirmed = window.confirm("Delete this staff member?");
    if (!confirmed) return;

    try {
      const res = await fetch(`${API_URL}/${userId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        setStatus({ type: "success", msg: "Staff member deleted successfully." });
        fetchStaff();
      } else {
        setStatus({ type: "error", msg: data.message || "Failed to delete staff member." });
      }
    } catch {
      setStatus({ type: "error", msg: "Connection to backend failed." });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8 pt-24 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight">Staff Registry</h1>
            <p className="text-zinc-500 text-xs mt-1 uppercase tracking-widest font-bold">Core Banking Administration</p>
          </div>
          <ShieldCheck className="text-pink-600" size={32} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* REGISTRATION FORM */}
          <div className="lg:col-span-4">
            <form onSubmit={handleRegister} className="bg-zinc-900 border border-zinc-800 p-6 rounded-[2rem] space-y-4 sticky top-24">
              <h2 className="text-lg font-bold flex items-center gap-2 mb-2">
                <UserPlus size={18} className="text-pink-600" /> New Staff Member
              </h2>

              <div className="grid grid-cols-2 gap-2">
                <input required className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl text-sm focus:border-pink-600 outline-none" placeholder="First Name" 
                  value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                <input required className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl text-sm focus:border-pink-600 outline-none" placeholder="Last Name" 
                  value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
              </div>

              <input required className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded-xl text-sm focus:border-pink-600 outline-none" placeholder="Username" 
                value={form.username} onChange={e => setForm({...form, username: e.target.value})} />

              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-zinc-600" size={16} />
                <input type="email" required className="w-full bg-zinc-950 border border-zinc-800 p-3 pl-10 rounded-xl text-sm focus:border-pink-600 outline-none" placeholder="Email Address" 
                  value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-zinc-600" size={16} />
                <input type="password" required className="w-full bg-zinc-950 border border-zinc-800 p-3 pl-10 rounded-xl text-sm focus:border-pink-600 outline-none" placeholder="Password" 
                  value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl text-xs font-bold uppercase" value={form.roleId} onChange={e => setForm({...form, roleId: e.target.value})}>
                  <option value="2">Manager</option>
                  <option value="3">Teller</option>
                  <option value="4">Accountant</option>
                </select>
                <select className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl text-xs font-bold uppercase" value={form.branchId} onChange={e => setForm({...form, branchId: e.target.value})}>
                  <option value="1">Addis Branch</option>
                  <option value="2">Bole Branch</option>
                </select>
              </div>

              <button disabled={isLoading} className="w-full bg-pink-600 py-4 rounded-xl font-bold hover:bg-pink-700 transition-all flex justify-center items-center gap-2 shadow-lg shadow-pink-900/20 active:scale-95 disabled:opacity-50">
                {isLoading ? <Loader2 className="animate-spin" size={18} /> : "Register Member"}
              </button>

              {status.msg && (
                <p className={`text-[11px] text-center font-bold tracking-tighter uppercase ${status.type === 'success' ? 'text-emerald-500' : 'text-red-500'}`}>
                  {status.msg}
                </p>
              )}
            </form>
          </div>

          {/* STAFF LIST DISPLAY */}
          <div className="lg:col-span-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                <h3 className="font-bold text-zinc-400 text-sm uppercase tracking-widest">Active Personnel</h3>
                <span className="bg-zinc-800 px-3 py-1 rounded-full text-[10px] font-bold text-zinc-500">{staff.length} Total</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-zinc-950 text-zinc-600 text-[10px] font-black uppercase">
                    <tr>
                      <th className="p-5">Name / Username</th>
                      <th className="p-5">Email</th>
                      <th className="p-5">Role</th>
                      <th className="p-5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {staff.map((s) => (
                      <tr key={s.UserId} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-5">
                          <div>
                            <p className="font-bold text-sm text-white capitalize">{s.FirstName} {s.LastName}</p>
                            <p className="text-zinc-500 text-[11px] font-mono italic">@{s.Username}</p>
                          </div>
                        </td>
                        <td className="p-5 text-zinc-400 text-xs">{s.Email}</td>
                        <td className="p-5">
                          <span className="px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-[9px] font-black text-pink-500 uppercase tracking-tighter">
                            {s.RoleId === 1 ? 'Admin' : s.RoleId === 2 ? 'Manager' : s.RoleId === 3 ? 'Teller' : 'Accountant'}
                          </span>
                        </td>
                        <td className="p-5">
                           <button
                             type="button"
                             onClick={() => handleDelete(s.UserId)}
                             className="text-zinc-700 hover:text-red-500 transition-colors"
                             aria-label={`Delete ${s.Username}`}
                           >
                             <Trash2 size={16} />
                           </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
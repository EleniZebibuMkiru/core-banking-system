"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Phone, Landmark, UserRound, MapPin, Mail, Building2, BadgeInfo, Loader2 } from 'lucide-react';

type ClientAccount = {
  accountNumber: string;
  balance: number;
  productId: number | null;
  branchId: number | null;
  accountStatus: string | null;
};

type ClientDetails = {
  clientId: number;
  name: string;
  dateOfBirth: string | null;
  typeId: number | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  category: string | null;
  branch: string | null;
  status: string | null;
  firstName: string | null;
  middleName: string | null;
  lastName: string | null;
  gender: string | null;
  organizationName: string | null;
  tin: string | null;
  accounts: ClientAccount[];
};

export default function ClientManagementPage() {
  const [phone, setPhone] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [client, setClient] = useState<ClientDetails | null>(null);
  const [editing, setEditing] = useState(false);
  const [editFields, setEditFields] = useState<Partial<ClientDetails>>({});

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setClient(null);

    try {
      const params = new URLSearchParams();

      if (phone.trim()) params.set('phone', phone.trim());
      if (accountNumber.trim()) params.set('accountNumber', accountNumber.trim());

      const res = await fetch(`http://localhost:5000/api/clients/search?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || 'Client not found.');
        return;
      }

      setClient(data.client);
      setMessage('Client record loaded successfully.');
    } catch {
      setMessage('Connection to backend failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 pt-24">
      <div className="max-w-7xl mx-auto mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-pink-500 font-bold">Admin Client Management</p>
          <h1 className="text-4xl font-black tracking-tight mt-2">Search Client Details</h1>
          <p className="text-zinc-500 mt-2">Look up a client using phone number or account number.</p>
        </div>
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2 text-sm font-semibold text-white transition-all hover:border-pink-600 hover:bg-pink-600"
        >
          Back to Admin
        </Link>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-4 bg-zinc-900/60 border border-zinc-800 rounded-[2rem] p-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2 mb-2">
                <Phone size={14} /> Phone Number
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-pink-500"
                placeholder="Enter client phone number"
              />
            </div>

            <div className="flex items-center justify-center text-xs uppercase tracking-[0.3em] text-zinc-600 font-bold">
              OR
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2 mb-2">
                <Landmark size={14} /> Account Number
              </label>
              <input
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-pink-500"
                placeholder="Enter account number"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-pink-600 px-4 py-3 font-bold hover:bg-pink-700 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
              Search Client
            </button>

            {message && (
              <p className="text-sm text-zinc-400 bg-black/30 border border-zinc-800 rounded-xl p-3">
                {message}
              </p>
            )}
          </form>
        </div>

        <div className="xl:col-span-8 bg-zinc-900/60 border border-zinc-800 rounded-[2rem] p-6">
          {client ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 font-bold">Client Profile</p>
                  <h2 className="text-3xl font-black mt-2">{client.name}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-zinc-300">
                    <BadgeInfo size={16} className="text-pink-500" />
                    {client.status || 'Unknown Status'}
                  </div>
                  <div className="flex items-center gap-2">
                    {!editing ? (
                      <button
                        onClick={() => {
                          setEditing(true);
                          setEditFields({
                            Name: client.name,
                            Phone: client.phone || undefined,
                            Email: client.email || undefined,
                            Address: client.address || undefined,
                            Category: client.category || undefined,
                            Branch: client.branch || undefined,
                            Status: client.status || undefined,
                          } as any);
                        }}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-sm font-semibold text-white hover:border-pink-600 hover:bg-pink-600"
                      >
                        Edit
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={async () => {
                            // Save
                            setMessage('');
                            try {
                              const body: any = {
                                Name: editFields.Name,
                                Phone: editFields.Phone,
                                Email: editFields.Email,
                                Address: editFields.Address,
                                Category: editFields.Category,
                                Branch: editFields.Branch,
                                Status: editFields.Status,
                              };
                              const res = await fetch(`http://localhost:5000/api/clients/${client.clientId}`, {
                                method: 'PUT',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify(body),
                              });
                              const data = await res.json();
                              if (!res.ok) {
                                setMessage(data.message || 'Failed to update client.');
                              } else {
                                setMessage(data.message || 'Client updated successfully.');
                                // Update the current card immediately so a changed phone number is visible
                                setClient((current) => current ? ({
                                  ...current,
                                  name: String(editFields.Name ?? current.name),
                                  phone: editFields.Phone ?? current.phone,
                                  email: editFields.Email ?? current.email,
                                  address: editFields.Address ?? current.address,
                                  category: editFields.Category ?? current.category,
                                  branch: editFields.Branch ?? current.branch,
                                  status: editFields.Status ?? current.status,
                                }) : current);
                                setEditing(false);
                              }
                            } catch (err) {
                              setMessage('Connection to backend failed.');
                            }
                          }}
                          className="rounded-xl border border-zinc-800 bg-emerald-600/90 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditing(false)}
                          className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-sm font-semibold text-white hover:border-red-600 hover:bg-red-600"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DetailCard icon={<UserRound size={16} />} label="Client ID" value={client.clientId} />
                {!editing ? (
                  <>
                    <DetailCard icon={<Phone size={16} />} label="Phone" value={client.phone || '-'} />
                    <DetailCard icon={<Mail size={16} />} label="Email" value={client.email || '-'} />
                    <DetailCard icon={<MapPin size={16} />} label="Address" value={client.address || '-'} />
                    <DetailCard icon={<Building2 size={16} />} label="Branch" value={client.branch || '-'} />
                    <DetailCard icon={<Landmark size={16} />} label="Category" value={client.category || '-'} />
                  </>
                ) : (
                  <>
                    <EditableCard label="Name" value={(editFields as any).Name || client.name || ''} onChange={(v) => setEditFields((s) => ({ ...s, Name: v } as any))} />
                    <EditableCard label="Phone" value={editFields.Phone || (client.phone || '')} onChange={(v) => setEditFields((s) => ({ ...s, Phone: v }))} />
                    <EditableCard label="Email" value={editFields.Email || (client.email || '')} onChange={(v) => setEditFields((s) => ({ ...s, Email: v }))} />
                    <EditableCard label="Address" value={editFields.Address || (client.address || '')} onChange={(v) => setEditFields((s) => ({ ...s, Address: v }))} />
                    <EditableCard label="Branch" value={editFields.Branch || (client.branch || '')} onChange={(v) => setEditFields((s) => ({ ...s, Branch: v }))} />
                    <EditableCard label="Category" value={editFields.Category || (client.category || '')} onChange={(v) => setEditFields((s) => ({ ...s, Category: v }))} />
                  </>
                )}
              </div>

              <div className="bg-black/30 border border-zinc-800 rounded-2xl p-5">
                <h3 className="font-bold text-zinc-300 mb-4">Accounts</h3>
                {client.accounts.length > 0 ? (
                  <div className="space-y-3">
                    {client.accounts.map((account) => (
                      <div key={account.accountNumber} className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3">
                        <div>
                          <p className="font-mono text-white">{account.accountNumber}</p>
                          <p className="text-xs uppercase tracking-widest text-zinc-500">{account.accountStatus || 'Unknown'}</p>
                        </div>
                        <p className="font-mono text-emerald-500 font-bold">
                          {Number(account.balance || 0).toLocaleString()} ETB
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500">No account records found for this client.</p>
                )}
              </div>
            </div>
          ) : (
            <div className="min-h-[420px] flex items-center justify-center text-center text-zinc-500">
              <div>
                <Search size={32} className="mx-auto mb-4 text-zinc-700" />
                <p className="font-semibold text-zinc-400">Search for a client to view details here.</p>
                <p className="text-sm mt-2">Use phone number or account number.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2">
        {icon}
        {label}
      </div>
      <p className="text-white font-semibold break-words">{value}</p>
    </div>
  );
}

function EditableCard({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2">
        {label}
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-white font-semibold outline-none"
      />
    </div>
  );
}
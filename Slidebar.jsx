import React from 'react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'doctors', label: 'Doctors & Booking' },
  { id: 'ai', label: 'AI Assistant' },
  { id: 'records', label: 'Medical Vault' },
];

export default function Slidebar({ activeTab, onSelectTab, onLogout }) {
  return (
    <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-5 flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold text-teal-700 mb-6">CareSync AI</h1>
        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                activeTab === item.id
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <button
        onClick={onLogout}
        className="mt-6 w-full border border-red-200 text-red-600 py-2 rounded-xl text-xs font-semibold hover:bg-red-50"
      >
        Logout
      </button>
    </aside>
  );
}
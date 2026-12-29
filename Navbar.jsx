import React from 'react';

const PAGE_TITLES = {
  dashboard: 'Patient Dashboard',
  doctors: 'Doctors Availability & Slot Booking',
  ai: 'Multilingual AI Health Assistant',
  records: 'Permanent Medical Records Vault',
};

export default function Navbar({ user, activeTab }) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <h2 className="text-base md:text-lg font-bold text-slate-800">
        {PAGE_TITLES[activeTab] || 'CareSync AI'}
      </h2>
      <div className="text-right">
        <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
        <p className="text-xs text-slate-500">{user?.email}</p>
      </div>
    </header>
  );
}
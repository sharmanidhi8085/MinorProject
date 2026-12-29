import React from 'react';
import SectionCard from '../component/SectionCard';

export default function DashboardPage({ user, appointments, records, onNavigate }) {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-6 rounded-2xl">
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <p className="text-sm text-teal-100 mt-1">
          Manage upcoming appointments, book doctors, analyze reports in your language, and view saved records.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('doctors')}
            className="bg-white text-teal-700 px-4 py-2 rounded-lg text-xs font-bold"
          >
            Book Doctor Appointment
          </button>
          <button
            onClick={() => onNavigate('ai')}
            className="bg-teal-900 text-white px-4 py-2 rounded-lg text-xs font-bold"
          >
            Open AI Assistant
          </button>
        </div>
      </div>

      <SectionCard
        title="Upcoming Appointments"
        subtitle="Scheduled visits fetched from MySQL database"
      >
        {appointments.length === 0 ? (
          <p className="text-sm text-slate-500">Abhi koi upcoming appointment nahi hai.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="p-4 rounded-xl border bg-slate-50 flex justify-between items-start"
              >
                <div>
                  <h3 className="font-bold text-slate-800">{appt.doctorName}</h3>
                  <p className="text-xs text-teal-700 font-medium">{appt.specialty}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {appt.date} • {appt.timeSlot}
                  </p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-semibold">
                  {appt.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard title="Medical Vault Summary">
        <p className="text-sm text-slate-700">
          Total Saved Reports, Prescriptions & AI Health Plans: <strong>{records.length}</strong>
        </p>
      </SectionCard>
    </div>
  );
}
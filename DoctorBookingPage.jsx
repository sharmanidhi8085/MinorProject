import React, { useState } from 'react';
import SectionCard from '../component/SectionCard';

const DOCTORS = [
  {
    id: 1,
    name: 'Dr. Kavita Rao',
    specialty: 'General Physician',
    timings: '10:00 AM - 02:00 PM',
    slots: ['10:30 AM', '11:30 AM', '01:00 PM'],
  },
  {
    id: 2,
    name: 'Dr. Rohan Deshmukh',
    specialty: 'Cardiologist',
    timings: '02:30 PM - 06:30 PM',
    slots: ['03:00 PM', '04:30 PM', '05:45 PM'],
  },
  {
    id: 3,
    name: 'Dr. Snehal Reddy',
    specialty: 'Nutrition & Internal Medicine',
    timings: '11:00 AM - 04:00 PM',
    slots: ['11:30 AM', '02:00 PM', '03:15 PM'],
  },
];

export default function DoctorBookingPage({ user, onBooked }) {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [symptoms, setSymptoms] = useState('');

  const handleBook = async (e) => {
    e.preventDefault();
    const payload = {
      patientId: user.id,
      doctorName: selectedDoc.name,
      specialty: selectedDoc.specialty,
      date,
      timeSlot,
      symptoms,
      status: 'Confirmed',
    };

    const res = await fetch('http://localhost:8080/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const saved = await res.json();
      onBooked(saved);
      setSelectedDoc(null);
      setDate('');
      setTimeSlot('');
      setSymptoms('');
    }
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Available Doctors & Timings"
        subtitle="Choose a doctor and select an available time slot"
      >
        <div className="grid md:grid-cols-3 gap-4">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="p-4 rounded-xl border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-slate-800">{doc.name}</h3>
                <p className="text-xs text-teal-700 font-semibold">{doc.specialty}</p>
                <p className="text-xs text-slate-500 mt-2">Timings: {doc.timings}</p>
              </div>
              <button
                onClick={() => {
                  setSelectedDoc(doc);
                  setTimeSlot(doc.slots[0]);
                }}
                className="mt-4 bg-teal-600 text-white py-2 rounded-lg text-xs font-semibold hover:bg-teal-700"
              >
                Book Slot
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      {selectedDoc && (
        <SectionCard title={`Book Appointment — ${selectedDoc.name}`}>
          <form onSubmit={handleBook} className="space-y-3 max-w-md">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm"
            />
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm"
            >
              {selectedDoc.slots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Symptoms / Reason for visit"
              required
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-teal-600 text-white px-4 py-2 rounded-lg text-xs font-semibold"
              >
                Confirm Booking
              </button>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="bg-slate-200 px-4 py-2 rounded-lg text-xs"
              >
                Cancel
              </button>
            </div>
          </form>
        </SectionCard>
      )}
    </div>
  );
}
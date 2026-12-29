import React, { useState } from 'react';
import SectionCard from '../component/SectionCard';

export default function MedicalVaultPage({ records }) {
  const [activeRecord, setActiveRecord] = useState(null);

  return (
    <div className="space-y-6">
      <SectionCard
        title="Permanent Medical Records Vault"
        subtitle="Saved reports, prescriptions, and AI plans from SQL database"
      >
        {records.length === 0 ? (
          <p className="text-sm text-slate-500">Koi saved record nahi mila.</p>
        ) : (
          <div className="divide-y">
            {records.map((rec) => (
              <div key={rec.id} className="py-3 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm">{rec.title}</h3>
                  <p className="text-xs text-slate-500">
                    {rec.doctor} • {rec.date}
                  </p>
                </div>
                <button
                  onClick={() => setActiveRecord(rec)}
                  className="text-xs bg-teal-50 text-teal-700 px-3 py-1.5 rounded-lg font-semibold"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      {activeRecord && (
        <SectionCard title={activeRecord.title}>
          <p className="text-xs text-slate-500">
            By {activeRecord.doctor} on {activeRecord.date}
          </p>
          <p className="text-sm text-slate-700 whitespace-pre-line mt-2">
            {activeRecord.summary}
          </p>
          {activeRecord.dietPlan && (
            <div className="mt-3 p-3 bg-emerald-50 rounded-lg text-sm text-emerald-900">
              <strong>Diet Plan:</strong> {activeRecord.dietPlan}
            </div>
          )}
        </SectionCard>
      )}
    </div>
  );
}
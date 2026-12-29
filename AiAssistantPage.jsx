import React, { useState } from 'react';
import SectionCard from '../component/SectionCard';

export default function AiAssistantPage({ user, onRecordSaved }) {
  const [language, setLanguage] = useState('Hindi');
  const [query, setQuery] = useState('');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('language', language);
    formData.append('query', query);
    if (file) formData.append('reportFile', file);

    try {
      const res = await fetch('http://localhost:8080/api/ai/analyze', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      } else {
        alert(`AI error: ${res.status}. Backend terminal check karein.`);
      }
    } catch {
      alert('Backend se connect nahi ho paya.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = () => {
    const win = window.open('', '_blank');
    win.document.write(`
      <html>
        <body style="font-family: sans-serif; padding: 24px;">
          <h2>CareSync AI — Personalized Health & Diet Plan (${language})</h2>
          <p><strong>Patient:</strong> ${user.name}</p>
          <h3>Report Explanation</h3>
          <p>${result.explanation}</p>
          <h3>Medicines & Dosage</h3>
          <pre style="font-family: inherit; white-space: pre-wrap;">${result.medicines}</pre>
          <h3>Diet Plan</h3>
          <p>${result.dietPlan}</p>
        </body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const handleSaveRecord = async () => {
    const payload = {
      patientId: user.id,
      title: file ? `${file.name} (${language} AI Plan)` : `AI Health Plan (${language})`,
      doctor: 'CareSync AI Assistant',
      date: new Date().toISOString().slice(0, 10),
      summary: `${result.explanation}\n\nMedicines:\n${result.medicines}`,
      dietPlan: result.dietPlan,
    };

    const res = await fetch('http://localhost:8080/api/records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const saved = await res.json();
      onRecordSaved(saved);
    }
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Multilingual AI Report Explainer & Assistant"
        subtitle="Upload report image/PDF or ask a question in your preferred language"
      >
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Select Output Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="p-2.5 border rounded-lg text-sm font-medium"
            >
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
              <option value="Marathi">Marathi</option>
              <option value="Telugu">Telugu</option>
              <option value="Tamil">Tamil</option>
              <option value="Bengali">Bengali</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Upload Report (Image / PDF)
            </label>
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => setFile(e.target.files[0] || null)}
              className="text-sm"
            />
          </div>

          <textarea
            rows="3"
            placeholder="Apni report ya health query yahan likhein..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full p-3 border rounded-lg text-sm"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700"
          >
            {loading ? 'Generating Plan...' : `Explain & Generate Plan (${language})`}
          </button>
        </form>
      </SectionCard>

      {result && (
        <SectionCard title={`AI Health Plan (${language})`}>
          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <h4 className="font-bold text-slate-900">Report Explanation:</h4>
              <p className="mt-1">{result.explanation}</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Medicines & Dosage:</h4>
              <p className="mt-1 whitespace-pre-line">{result.medicines}</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Diet Plan:</h4>
              <p className="mt-1 whitespace-pre-line">{result.dietPlan}</p>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap gap-3">
            <button
              onClick={handleDownloadPdf}
              className="bg-slate-800 text-white px-4 py-2 rounded-lg text-xs font-semibold"
            >
              Download PDF
            </button>
            <button
              onClick={handleSaveRecord}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-semibold"
            >
              Save Permanently to Database
            </button>
          </div>
        </SectionCard>
      )}
    </div>
  );
}
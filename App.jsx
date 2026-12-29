import './App.css'
import { useState, useEffect } from 'react';
import Slidebar from './component/Slidebar';
import Navbar from './component/Navbar';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import DoctorBookingPage from './pages/DoctorBookingPage';
import AiAssistantPage from './pages/AiAssistantPage';
import MedicalVaultPage from './pages/MedicalVaultPage';

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [appointments, setAppointments] = useState([]);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:8080/api/appointments/${user.id}`)
      .then((res) => (res.ok ? res.json() : []))
      .then(setAppointments)
      .catch(() => setAppointments([]));

    fetch(`http://localhost:8080/api/records/${user.id}`)
      .then((res) => (res.ok ? res.json() : []))
      .then(setRecords)
      .catch(() => setRecords([]));
  }, [user]);

  const handleLogout = () => {
    setUser(null);
    setAppointments([]);
    setRecords([]);
    setActiveTab('dashboard');
  };

  if (!user) {
    return (
      <AuthPage
        onAuthSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          setActiveTab('dashboard');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <Slidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col">
        <Navbar user={user} activeTab={activeTab} />

        <main className="flex-1 p-6 md:p-8 max-w-5xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <DashboardPage
              user={user}
              appointments={appointments}
              records={records}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'doctors' && (
            <DoctorBookingPage
              user={user}
              onBooked={(newAppt) => {
                setAppointments((prev) => [...prev, newAppt]);
                setActiveTab('dashboard');
              }}
            />
          )}

          {activeTab === 'ai' && (
            <AiAssistantPage
              user={user}
              onRecordSaved={(savedRec) => {
                setRecords((prev) => [savedRec, ...prev]);
                alert('Record permanently database mein save ho gaya!');
              }}
            />
          )}

          {activeTab === 'records' && <MedicalVaultPage records={records} />}
        </main>
      </div>
    </div>
  );
}
import { useState } from 'react';

export default function AuthPage({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', age: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const url = isRegister
      ? 'http://localhost:8080/api/auth/register'
      : 'http://localhost:8080/api/auth/login';

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Auth failed');
      const userData = await res.json();
      onAuthSuccess(userData);
    } catch {
      setError('Backend se connect nahi ho pa raha ya details galat hain.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md w-full max-w-md space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-teal-700">CareSync AI</h1>
          <p className="text-sm text-slate-500">
            {isRegister ? 'Create a new patient account' : 'Sign in to your patient portal'}
          </p>
        </div>

        {error && (
          <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {isRegister && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
              <input
                type="number"
                placeholder="Age"
                required
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </>
          )}
          <input
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-2.5 border rounded-lg text-sm"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-2.5 border rounded-lg text-sm"
          />
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700"
          >
            {isRegister ? 'Create Account' : 'Login'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
          className="w-full text-center text-xs text-teal-700 font-medium hover:underline"
        >
          {isRegister ? 'Already have an account? Login' : 'New patient? Sign up here'}
        </button>
      </div>
    </div>
  );
}
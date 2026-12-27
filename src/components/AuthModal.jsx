import { useState } from 'react';
import { useSession } from '../context/SessionContext';
import Modal from './Modal';

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, login, loginDemo } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    login(email);
    setEmail('');
    setPassword('');
  };

  return (
    <Modal open={authModalOpen} onClose={() => setAuthModalOpen(false)}>
      <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Sign In to A-TECH LIMITED</h3>
      <p style={{ color: 'var(--gray)', fontSize: 14, marginBottom: 20 }}>
        Access your client portal or try a quick demo session.
      </p>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid var(--border)',
              borderRadius: 8,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid var(--border)',
              borderRadius: 8,
            }}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: 10 }}>
          Sign In
        </button>
        <button
          type="button"
          className="btn btn-outline"
          style={{ width: '100%' }}
          onClick={loginDemo}
        >
          Continue with Demo Account
        </button>
      </form>
    </Modal>
  );
}

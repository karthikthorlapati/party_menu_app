import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './SignInPage.css';

function SignInPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If already authenticated, don't show the sign-in form at all
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(e) {
  e.preventDefault();
  setError('');

  if (!email.trim() || !password.trim()) {
    setError('Please enter both email and password.');
    return;
  }

  setIsSubmitting(true);
  const result = await login(email, password);
  setIsSubmitting(false);

  if (result.success) {
    navigate('/');
  } else {
    setError(result.message || 'Invalid email or password');
  }
}

  return (
    <div className="signin-page">
      <div className="signin-card">
        <div className="signin-brand">
          <span className="signin-icon" aria-hidden="true">🍽️</span>
          <h1>Party Menu</h1>
        </div>
        <p className="signin-subtitle">
          Sign in to explore our delicious menu
        </p>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="signin-form" noValidate>   
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
            required
            disabled={isSubmitting}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            disabled={isSubmitting}
          />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignInPage;
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './NotFoundPage.css';

function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="not-found-page">
      <h1 className="not-found-code">404</h1>
      <p className="not-found-message">Page Not Found</p>
      <Link to={isAuthenticated ? '/' : '/signin'} className="not-found-link">
        {isAuthenticated ? 'Back to Menu' : 'Go to Sign In'}
      </Link>
    </div>
  );
}

export default NotFoundPage;
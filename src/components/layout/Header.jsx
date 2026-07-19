import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useSavedRecipes } from '../../context/SavedRecipesContext.jsx';
import './Header.css';

function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const { count } = useSavedRecipes();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/signin');
  }

  return (
    <header className="app-header page-container">
      <div className="header-titles">
        <Link to="/" className="header-title">Party Menu</Link>
        {isAuthenticated && user && (
          <p className="header-welcome">Welcome, {user.name}</p>
        )}
      </div>

      <div className="header-right">
        <Link to="/saved-recipes" className="pill-button">
          Saved Recipes
          {count > 0 && <span className="saved-badge">{count}</span>}
        </Link>

        {isAuthenticated && (
          <button className="pill-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import { getMenuItemById } from '../data/menuData.js';
import { useSavedRecipes } from '../context/SavedRecipesContext.jsx';
import './FoodDetailPage.css';

function FoodDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = useSavedRecipes();

  const item = getMenuItemById(id);

  if (!item) {
    return (
      <div>
        <Header />
        <div className="page-container food-detail-not-found">
          <h2>Dish not found</h2>
          <Link to="/">Back to Menu</Link>
        </div>
      </div>
    );
  }

  const saved = isSaved(item.id);

  return (
    <div>
      <Header />
              <div className="page-container food-detail-page">
                <div className="food-detail-actions-top">
          <button className="pill-button" onClick={() => navigate('/')}>
            ← Back to Menu
          </button>
          <button
            className={`save-button ${saved ? 'save-button-active' : ''}`}
            onClick={() => toggleSaved(item.id)}
          >
            {saved ? '✓ Saved' : 'Save Recipe'}
          </button>
        </div>
       

        <div className="food-detail-main">
          <img src={item.image} alt={item.name} className="food-detail-hero" />

          <div className="food-detail-content">
            <div className="badge-row">
              <span className="category-pill">{item.category}</span>
              <span className={`diet-pill ${item.isVeg ? 'diet-veg' : 'diet-nonveg'}`}>
                {item.isVeg ? '🌿 Veg' : '🍗 Non-Veg'}
              </span>
            </div>
            <h1 className="food-detail-name">{item.name}</h1>
            <p className="food-detail-servings">{item.servings}</p>
            <p className="food-detail-description">{item.fullDescription}</p>
          </div>
        </div>

        <div className="ingredients-panel">
          <h3 className="ingredients-title">Ingredients</h3>
          <ul className="ingredients-list">
            {item.ingredients.map((ing, index) => (
              <li key={index}>
                <span>{ing.name}</span>
                <span className="ingredient-quantity">{ing.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FoodDetailPage;
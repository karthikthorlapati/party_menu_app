import { Link } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import SavedFoodCard from '../components/food/SavedFoodCard.jsx';
import { getMenuItemById } from '../data/menuData.js';
import { useSavedRecipes } from '../context/SavedRecipesContext.jsx';
import './SavedRecipesPage.css';

function SavedRecipesPage() {
  const { savedIds, removeRecipe } = useSavedRecipes();
  const savedItems = savedIds.map((id) => getMenuItemById(id)).filter(Boolean);

  return (
    <div>
      <Header />
      <div className="page-container saved-recipes-page">
        <div className="saved-recipes-top">
          <div>
            <h1>Saved Recipes</h1>
            <p className="saved-recipes-count">
              {savedItems.length} {savedItems.length === 1 ? 'recipe' : 'recipes'} saved
            </p>
          </div>
          <Link to="/" className="pill-button">Back to Menu</Link>
        </div>

        {savedItems.length === 0 ? (
          <div className="saved-empty-state">
            <p>No saved recipes yet.</p>
            <Link to="/" className="browse-link">Browse the menu</Link>
          </div>
        ) : (
          <div className="saved-recipes-grid">
            {savedItems.map((item) => (
              <SavedFoodCard key={item.id} item={item} onRemove={removeRecipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SavedRecipesPage;
import { useNavigate } from 'react-router-dom';
import '../food/FoodCard.css';
import './SavedFoodCard.css';

function SavedFoodCard({ item, onRemove }) {
  const navigate = useNavigate();

  function handleCardClick() {
    navigate(`/menu/${item.id}`);
  }

  function handleRemoveClick(e) {
    e.stopPropagation();
    onRemove(item.id);
  }

  return (
    <div className="food-card saved-food-card" onClick={handleCardClick}>
      <div className="food-card-image-wrapper">
        <img src={item.image} alt={item.name} className="food-card-image" />
        <span className={`diet-badge ${item.isVeg ? 'diet-veg' : 'diet-nonveg'}`}>
          {item.isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      </div>
      <div className="food-card-body">
        <span className="food-card-category">{item.category}</span>
        <h3 className="food-card-name">{item.name}</h3>
        <p className="food-card-description">{item.description}</p>
        <span className="food-card-servings">{item.servings}</span>
        <button className="remove-button" onClick={handleRemoveClick}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default SavedFoodCard;
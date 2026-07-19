import { useNavigate } from 'react-router-dom';
import './FoodCard.css';

function FoodCard({ item }) {
  const navigate = useNavigate();

  function handleClick() {
    navigate(`/menu/${item.id}`);
  }

  return (
    <div className="food-card" onClick={handleClick}>
      <div className="food-card-image-wrapper">
        <img src={item.image} alt={item.name} className="food-card-image" />
        <span
          className={`diet-badge ${item.isVeg ? 'diet-veg' : 'diet-nonveg'}`}
        >
          {item.isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      </div>

      <div className="food-card-body">
        <span className="food-card-category">{item.category}</span>
        <h3 className="food-card-name">{item.name}</h3>
        <p className="food-card-description">{item.description}</p>
        <span className="food-card-servings">{item.servings}</span>
      </div>
    </div>
  );
}

export default FoodCard;
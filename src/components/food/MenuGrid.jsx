import FoodCard from './FoodCard.jsx';
import './MenuGrid.css';

function MenuGrid({ items }) {
  if (items.length === 0) {
    return (
      <div className="menu-empty-state">
        No dishes found. Try different filters.
      </div>
    );
  }

  return (
    <div className="menu-grid">
      {items.map((item) => (
        <FoodCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default MenuGrid;
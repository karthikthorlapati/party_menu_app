import { useState } from 'react';
import './FilterBar.css';

const CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Starter', value: 'starter' },
  { label: 'Main', value: 'main' },
  { label: 'Sides', value: 'sides' },
  { label: 'Desert', value: 'desert' },
];

const DIETS = [
  { label: 'All', value: 'all', icon: null },
  { label: 'Veg', value: 'veg', icon: '🌿' },
  { label: 'Non-Veg', value: 'nonveg', icon: '🍗' },
];

function FilterBar({ onFilterChange }) {
  const [category, setCategory] = useState('all');
  const [diet, setDiet] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [appliedName, setAppliedName] = useState('');

  function handleCategoryClick(value) {
    setCategory(value);
    onFilterChange({ category: value, diet, name: appliedName });
  }

  function handleDietClick(value) {
    setDiet(value);
    onFilterChange({ category, diet: value, name: appliedName });
  }

  function handleSearchClick() {
    setAppliedName(searchInput);
    onFilterChange({ category, diet, name: searchInput });
  }

  function handleSearchKeyDown(e) {
    if (e.key === 'Enter') handleSearchClick();
  }

  return (
    <div className="filter-panel">
      <div className="filter-group">
        <span className="filter-label">Category</span>
        <div className="chip-row">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              className={`chip ${category === c.value ? 'chip-active' : ''}`}
              onClick={() => handleCategoryClick(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <span className="filter-label">Diet</span>
        <div className="chip-row">
          {DIETS.map((d) => (
            <button
              key={d.value}
              className={`chip ${diet === d.value ? 'chip-active' : ''}`}
              onClick={() => handleDietClick(d.value)}
            >
              {d.icon && <span className="chip-icon">{d.icon}</span>}
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="search-row">
        <input
          type="text"
          className="search-input"
          placeholder="Search dishes..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={handleSearchKeyDown}
        />
        <button className="search-button" onClick={handleSearchClick}>
          Search
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
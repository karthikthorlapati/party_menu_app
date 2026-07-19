import { useState, useMemo } from 'react';
import Header from '../components/layout/Header.jsx';
import FilterBar from '../components/filters/FilterBar.jsx';
import MenuGrid from '../components/food/MenuGrid.jsx';
import { filterMenuItems } from '../data/menuData.js';
import './MenuPage.css';

function MenuPage() {
  const [filters, setFilters] = useState({ category: 'all', diet: 'all', name: '' });
  const filteredItems = useMemo(() => filterMenuItems(filters), [filters]);

  return (
    <div>
      <Header />
      <div className="page-container">
        <FilterBar onFilterChange={setFilters} />
        <p className="menu-count">{filteredItems.length} items found</p>
        <MenuGrid items={filteredItems} />
      </div>
    </div>
  );
}

export default MenuPage;
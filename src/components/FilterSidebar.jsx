import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import styles from '../styles/Projects.module.css';

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    location: searchParams.get('location') || ''
  });

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.location) params.set('location', filters.location);
    setSearchParams(params);
  }, [filters, setSearchParams]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const categories = ['Modern', 'Contemporary', 'Traditional', 'Minimalist', 'Industrial'];
  const locations = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];

  return (
    <div className={styles.filterSidebar}>
      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Category</h3>
        {categories.map(category => (
          <div key={category} className={styles.filterOption}>
            <label>
              <input
                type="radio"
                name="category"
                value={category.toLowerCase()}
                checked={filters.category === category.toLowerCase()}
                onChange={handleFilterChange}
              />
              {category}
            </label>
          </div>
        ))}
      </div>

      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Price Range</h3>
        <div className={styles.priceRange}>
          <input
            type="number"
            name="minPrice"
            placeholder="Min"
            value={filters.minPrice}
            onChange={handleFilterChange}
            className={styles.priceInput}
          />
          <span>-</span>
          <input
            type="number"
            name="maxPrice"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={handleFilterChange}
            className={styles.priceInput}
          />
        </div>
      </div>

      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Location</h3>
        {locations.map(location => (
          <div key={location} className={styles.filterOption}>
            <label>
              <input
                type="radio"
                name="location"
                value={location.toLowerCase()}
                checked={filters.location === location.toLowerCase()}
                onChange={handleFilterChange}
              />
              {location}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterSidebar;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchRestaurants } from '../services/api';

const RestaurantList = ({ onLogout }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterPrice, setFilterPrice] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    const getData = async () => {
      const data = await fetchRestaurants();
      setRestaurants(data);
      setFilteredRestaurants(data);
      setLoading(false);
    };
    getData();
  }, []);

  useEffect(() => {
    let result = restaurants;

    if (filterOpen) {
      result = result.filter(r => r.isOpen);
    }

    if (filterPrice !== 'all') {
      result = result.filter(r => r.price_range === filterPrice);
    }

    if (filterCategory !== 'all') {
      result = result.filter(r => r.categories.includes(filterCategory));
    }

    setFilteredRestaurants(result);
  }, [filterOpen, filterPrice, filterCategory, restaurants]);

  const clearFilters = () => {
    setFilterOpen(false);
    setFilterPrice('all');
    setFilterCategory('all');
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#002b5c' : '#ccc' }}>★</span>
    ));
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <header>
        <h1>Restaurants</h1>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      </header>

      <div className="filter-nav">
        <span>Filter By:</span>
        <label className="filter-group">
          <input
            type="checkbox"
            checked={filterOpen}
            onChange={(e) => setFilterOpen(e.target.checked)}
          />
          Open Now
        </label>

        <select className="filter-group" value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)}>
          <option value="all">Price</option>
          <option value="$">$</option>
          <option value="$$">$$</option>
          <option value="$$$">$$$</option>
          <option value="$$$$">$$$$</option>
        </select>

        <select className="filter-group" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">Categories</option>
          <option value="Thai">Thai</option>
          <option value="Seafood">Seafood</option>
          <option value="Japanese">Japanese</option>
          <option value="Italian">Italian</option>
          <option value="American">American</option>
          <option value="Mexican">Mexican</option>
          <option value="Steakhouses">Steakhouses</option>
        </select>

        <button className="clear-all" onClick={clearFilters}>CLEAR ALL</button>
      </div>

      <section>
        <h2>All Restaurants</h2>
        <div className="restaurant-grid">
          {filteredRestaurants.map(restaurant => (
            <div key={restaurant.id} className="restaurant-card">
              <img src={restaurant.photos[0]} alt={restaurant.name} className="restaurant-image" />
              <div className="restaurant-info">
                <h3>{restaurant.name}</h3>
                <div className="rating">
                  {renderStars(restaurant.rating)}
                </div>
                <div className="details">
                  <span>{restaurant.categories[0]} - {restaurant.price_range}</span>
                  <div className="status">
                    <div className={`status-dot ${restaurant.isOpen ? 'status-open' : 'status-closed'}`}></div>
                    <span>{restaurant.isOpen ? 'OPEN NOW' : 'CLOSED'}</span>
                  </div>
                </div>
              </div>
              <Link to={`/restaurant/${restaurant.id}`} className="learn-more-btn">
                LEARN MORE
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="load-more-container">
        <button className="load-more-btn">LOAD MORE</button>
      </div>
    </div>
  );
};

export default RestaurantList;

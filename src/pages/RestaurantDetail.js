import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchRestaurantById } from '../services/api';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      const data = await fetchRestaurantById(id);
      setRestaurant(data);
      setLoading(false);
    };
    getData();
  }, [id]);

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#002b5c' : '#ccc' }}>★</span>
    ));
  };

  if (loading) return <div className="container">Loading...</div>;
  if (!restaurant) return <div className="container">Restaurant not found. <Link to="/">Go back</Link></div>;

  // Google Maps Embed URL using lat/lng from API
  const mapUrl = `https://maps.google.com/maps?q=${restaurant.lat},${restaurant.lng}&z=15&output=embed`;

  return (
    <div className="container detail-view">
      <header className="detail-header">
        <h1>{restaurant.name}</h1>
        <div className="rating">
          {renderStars(restaurant.rating)}
          <span style={{ marginLeft: '10px', color: '#666', fontSize: '14px' }}>
            {restaurant.rating.toFixed(1)} Rating
          </span>
        </div>
      </header>

      {/* Map Implementation */}
      <div style={{ width: '100%', height: '350px', marginBottom: '40px', border: '1px solid #eee' }}>
        <iframe
          title="restaurant-location"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={mapUrl}
        ></iframe>
      </div>

      <section className="reviews-section">
        <h3>Reviews</h3>
        {restaurant.reviews && restaurant.reviews.length > 0 ? (
          restaurant.reviews.map(review => (
            <div key={review.id} className="review-item">
              <img src={review.image} alt={review.name} className="reviewer-img" />
              <div className="review-content">
                <h4>{review.name}</h4>
                <div className="rating">
                  {renderStars(review.rating)}
                </div>
                <p>{review.text}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </section>

      <Link to="/" className="learn-more-btn" style={{ maxWidth: '200px', display: 'block', margin: '40px 0' }}>
        BACK TO LIST
      </Link>
    </div>
  );
};

export default RestaurantDetail;

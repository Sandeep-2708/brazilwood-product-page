import React from 'react';
import './Reviews.css';

export default function Reviews() {
  const reviews = [
    {
      name: 'Ahmed',
      rating: 5,
      comment: 'I ordered 5 Brazilian wood plants and all arrived in great condition!',
    },
    {
      name: 'Shashank Parimi',
      rating: 4,
      comment: 'Great plant. Go for it!',
    },
    {
      name: 'Laxmi Sahu',
      rating: 3,
      comment: 'The bowl was broken. Packaging could be better.',
    }
  ];

  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>
      <p className="summary">⭐ 4.8 based on 119 reviews</p>
      {reviews.map((review, index) => (
        <div key={index} className="review">
          <strong>{review.name}</strong>
          <p className="stars">{'⭐'.repeat(review.rating)}</p>
          <p>{review.comment}</p>
        </div>
      ))}
    </section>
  );
}

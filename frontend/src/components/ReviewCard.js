import React, { useState } from 'react';

function ReviewCard({ review }) {
  const [approved, setApproved] = useState(false);

  return (
    <div className="border p-4 rounded shadow">
      <h2 className="font-semibold">{review.listingName}</h2>
      <p className="italic">Guest: {review.guestName}</p>
      <p>{review.publicReview}</p>
      <p>Average Rating: {review.averageRating.toFixed(1)}</p>
      <div className="mt-2">
        {review.categories.map((cat, idx) => (
          <span key={idx} className="mr-2 text-sm">
            {cat.name}: {cat.rating}
          </span>
        ))}
      </div>
      <label className="mt-2 block">
        <input
          type="checkbox"
          checked={approved}
          onChange={() => setApproved(!approved)}
        />
        {' '}Approved for public display
      </label>
    </div>
  );
}

export default ReviewCard;
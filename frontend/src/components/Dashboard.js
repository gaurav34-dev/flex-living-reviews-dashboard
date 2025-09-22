import React, { useEffect, useState } from 'react';
import ReviewCard from './ReviewCard';
import Filters from './Filters';
import axios from 'axios';

function Dashboard() {
  const [reviews, setReviews] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/reviews/hostaway').then((res) => {
      setReviews(res.data.data);
      setFiltered(res.data.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Flex Living Reviews Dashboard</h1>
      <Filters reviews={reviews} setFiltered={setFiltered} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
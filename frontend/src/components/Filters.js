import React from 'react';

function Filters({ reviews, setFiltered }) {
  const handleFilter = (e) => {
    const value = e.target.value;
    if (value === 'all') {
      setFiltered(reviews);
    } else {
      setFiltered(reviews.filter((r) => r.averageRating >= parseFloat(value)));
    }
  };

  return (
    <div className="mb-4">
      <label className="mr-2">Filter by Rating:</label>
      <select onChange={handleFilter}>
        <option value="all">All</option>
        <option value="9">9+</option>
        <option value="8">8+</option>
        <option value="7">7+</option>
      </select>
    </div>
  );
}

export default Filters;
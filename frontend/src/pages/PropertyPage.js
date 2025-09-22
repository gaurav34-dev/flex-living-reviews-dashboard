import React from 'react';
import { useParams } from 'react-router-dom';

function PropertyPage() {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Property Details: {id}</h1>
      <div className="mt-4">
        {/* Approved reviews would be fetched and displayed here */}
        <p>Approved guest reviews will appear here.</p>
      </div>
    </div>
  );
}

export default PropertyPage;
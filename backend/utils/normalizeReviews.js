function normalizeReviews(reviews) {
  return reviews.map((review) => ({
    id: review.id,
    type: review.type,
    status: review.status,
    guestName: review.guestName,
    listingName: review.listingName,
    publicReview: review.publicReview,
    submittedAt: review.submittedAt,
    categories: review.reviewCategory.map((cat) => ({
      name: cat.category,
      rating: cat.rating,
    })),
    averageRating:
      review.reviewCategory.reduce((sum, cat) => sum + cat.rating, 0) /
      review.reviewCategory.length,
  }));
}

module.exports = normalizeReviews;
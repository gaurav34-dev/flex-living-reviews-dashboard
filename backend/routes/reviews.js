const express = require('express');
const router = express.Router();
const normalizeReviews = require('../utils/normalizeReviews');
const mockData = require('../mock/hostawayReviews.json');

router.get('/hostaway', (req, res) => {
  const normalized = normalizeReviews(mockData.result);
  res.json({ status: 'success', data: normalized });
});

module.exports = router;
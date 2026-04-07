const express = require('express');
const {
  createHackathon,
  getHackathons,
  getHackathonById,
  getHackathonStats,
} = require('../controllers/hackathonController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(getHackathons).post(protect, authorize('Organizer'), createHackathon);
router.route('/:id').get(getHackathonById);
router.route('/stats/:id').get(protect, authorize('Organizer'), getHackathonStats);

module.exports = router;

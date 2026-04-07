const express = require('express');
const { addScore, getLeaderboard } = require('../controllers/scoreController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, authorize('Judge'), addScore);
router.route('/leaderboard/:hackathonId').get(getLeaderboard);

module.exports = router;

const express = require('express');
const {
  createTeam,
  joinTeam,
  getTeamsByHackathon,
  approveTeam,
} = require('../controllers/teamController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, createTeam);
router.route('/join').post(protect, joinTeam);
router.route('/hackathon/:hackathonId').get(getTeamsByHackathon);
router.route('/:id/approve').put(protect, authorize('Organizer'), approveTeam);

module.exports = router;

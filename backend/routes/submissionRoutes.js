const express = require('express');
const {
  uploadSubmission,
  getSubmissionsByHackathon,
} = require('../controllers/submissionController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, uploadSubmission);
router.route('/hackathon/:hackathonId').get(getSubmissionsByHackathon);

module.exports = router;

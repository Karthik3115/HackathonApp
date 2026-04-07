const Submission = require('../models/submission.model');
const Team = require('../models/team.model');
const Hackathon = require('../models/hackathon.model');

const uploadSubmission = async (req, res) => {
  const { teamId, hackathonId, githubLink, demoLink, fileUrl } = req.body;

  const hackathon = await Hackathon.findById(hackathonId);
  if (!hackathon) {
    return res.status(404).json({ message: 'Hackathon not found' });
  }

  // Check deadline
  if (new Date() > new Date(hackathon.deadline)) {
    return res.status(400).json({ message: 'Submission deadline has passed' });
  }

  // Check if team exists and user is a member
  const team = await Team.findById(teamId);
  if (!team || !team.members.includes(req.user._id)) {
    return res.status(403).json({ message: 'You are not a member of this team' });
  }

  const submission = await Submission.create({
    teamId,
    hackathonId,
    githubLink,
    demoLink,
    fileUrl,
  });

  if (submission) {
    const { io } = require('../index');
    io.emit('newSubmission', { hackathonId, teamName: team.name });
    res.status(201).json(submission);
  } else {
    res.status(400).json({ message: 'Invalid submission data' });
  }
};

const getSubmissionsByHackathon = async (req, res) => {
  const submissions = await Submission.find({ hackathonId: req.params.hackathonId })
    .populate('teamId', 'name members')
    .populate('hackathonId', 'title');
  res.json(submissions);
};

module.exports = { uploadSubmission, getSubmissionsByHackathon };

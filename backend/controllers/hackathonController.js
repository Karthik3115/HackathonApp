const Hackathon = require('../models/hackathon.model');

const Team = require('../models/team.model');
const Submission = require('../models/submission.model');
const Score = require('../models/score.model');

const createHackathon = async (req, res) => {
  const { title, description, deadline } = req.body;

  const hackathon = await Hackathon.create({
    title,
    description,
    deadline,
    organizerId: req.user._id,
  });

  if (hackathon) {
    res.status(201).json(hackathon);
  } else {
    res.status(400).json({ message: 'Invalid hackathon data' });
  }
};

const getHackathons = async (req, res) => {
  const hackathons = await Hackathon.find({}).populate('organizerId', 'name email');
  res.json(hackathons);
};

const getHackathonById = async (req, res) => {
  const hackathon = await Hackathon.findById(req.params.id).populate('organizerId', 'name email');

  if (hackathon) {
    res.json(hackathon);
  } else {
    res.status(404).json({ message: 'Hackathon not found' });
  }
};

const getHackathonStats = async (req, res) => {
  const hackathonId = req.params.id;
  
  try {
    const totalTeams = await Team.countDocuments({ hackathonId });
    const submissions = await Submission.find({ hackathonId });
    const totalSubmissions = submissions.length;
    
    // Average score calculation
    const submissionIds = submissions.map(s => s._id);
    const scores = await Score.find({ submissionId: { $in: submissionIds } });
    
    const avgScore = scores.length > 0 
      ? (scores.reduce((acc, curr) => acc + curr.score, 0) / scores.length).toFixed(1)
      : 0;

    res.json({
      totalTeams,
      totalSubmissions,
      avgScore
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats' });
  }
};

module.exports = { createHackathon, getHackathons, getHackathonById, getHackathonStats };

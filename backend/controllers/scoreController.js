const Score = require('../models/score.model');
const Submission = require('../models/submission.model');

const addScore = async (req, res) => {
  const { submissionId, innovation, impact, design, feedback } = req.body;

  const score = await Score.create({
    submissionId,
    judgeId: req.user._id,
    innovation,
    impact,
    design,
    feedback,
  });

  if (score) {
    const { io } = require('../index');
    io.emit('newScore', { submissionId });
    res.status(201).json(score);
  } else {
    res.status(400).json({ message: 'Invalid score data' });
  }
};

const getLeaderboard = async (req, res) => {
  const submissions = await Submission.find({ hackathonId: req.params.hackathonId })
    .populate('teamId', 'name members')
    .lean();

  const scores = await Score.find({
    submissionId: { $in: submissions.map((s) => s._id) },
  });

  const leaderboard = submissions.map((submission) => {
    const submissionScores = scores.filter(
      (s) => s.submissionId.toString() === submission._id.toString()
    );

    const totalInnovation = submissionScores.reduce((acc, s) => acc + s.innovation, 0);
    const totalImpact = submissionScores.reduce((acc, s) => acc + s.impact, 0);
    const totalDesign = submissionScores.reduce((acc, s) => acc + s.design, 0);

    const count = submissionScores.length || 1;

    const averageInnovation = totalInnovation / count;
    const averageImpact = totalImpact / count;
    const averageDesign = totalDesign / count;

    const totalAverage = (averageInnovation + averageImpact + averageDesign) / 3;

    return {
      _id: submission._id,
      teamName: submission.teamId.name,
      averageScore: totalAverage.toFixed(2),
      individualAverages: {
        innovation: averageInnovation.toFixed(2),
        impact: averageImpact.toFixed(2),
        design: averageDesign.toFixed(2),
      },
    };
  });

  leaderboard.sort((a, b) => b.averageScore - a.averageScore);

  res.json(leaderboard);
};

module.exports = { addScore, getLeaderboard };

const Team = require('../models/team.model');
const Hackathon = require('../models/hackathon.model');
const User = require('../models/user.model');

const createTeam = async (req, res) => {
  const { name, hackathonId, description, memberEmails } = req.body;

  const hackathon = await Hackathon.findById(hackathonId);
  if (!hackathon) {
    return res.status(404).json({ message: 'Hackathon not found' });
  }

  // Check if user is already in a team for this hackathon
  const existingTeam = await Team.findOne({
    hackathonId,
    members: req.user._id,
  });

  if (existingTeam) {
    return res.status(400).json({ message: 'User already in a team for this hackathon' });
  }

  // Resolve emails to IDs
  let memberIds = [req.user._id]; // Include creator by default
  if (memberEmails && memberEmails.length > 0) {
    for (const email of memberEmails) {
      if (email.trim() === req.user.email) continue; // Skip if it's the creator's email
      const memberUser = await User.findOne({ email: email.trim() });
      if (!memberUser) {
        return res.status(404).json({ message: `User with email ${email} not found` });
      }
      memberIds.push(memberUser._id);
    }
  }

  const team = await Team.create({
    name,
    hackathonId,
    description,
    members: memberIds,
  });

  if (team) {
    res.status(201).json(team);
  } else {
    res.status(400).json({ message: 'Invalid team data' });
  }
};

const joinTeam = async (req, res) => {
  const { teamId } = req.body;

  const team = await Team.findById(teamId);
  if (!team) {
    return res.status(404).json({ message: 'Team not found' });
  }

  // Check if user is already in a team for this hackathon
  const existingTeam = await Team.findOne({
    hackathonId: team.hackathonId,
    members: req.user._id,
  });

  if (existingTeam) {
    return res.status(400).json({ message: 'User already in a team for this hackathon' });
  }

  team.members.push(req.user._id);
  await team.save();

  res.json(team);
};

const getTeamsByHackathon = async (req, res) => {
  const teams = await Team.find({ hackathonId: req.params.hackathonId }).populate('members', 'name email');
  res.json(teams);
};

const approveTeam = async (req, res) => {
  const team = await Team.findById(req.params.id);

  if (team) {
    team.isApproved = true;
    await team.save();
    res.json(team);
  } else {
    res.status(404).json({ message: 'Team not found' });
  }
};

module.exports = { createTeam, joinTeam, getTeamsByHackathon, approveTeam };

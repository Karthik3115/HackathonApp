const mongoose = require('mongoose');

const hackathonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  deadline: { type: Date, required: true },
  organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, default: 'Upcoming' }
}, { timestamps: true, collection: 'Hack' }); // Using the specific collection 'Hack'

module.exports = mongoose.model('Hackathon', hackathonSchema);

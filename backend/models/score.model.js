const mongoose = require('mongoose');

const scoreSchema = mongoose.Schema(
  {
    submissionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Submission',
    },
    judgeId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    innovation: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    impact: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    design: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    feedback: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Score = mongoose.model('Score', scoreSchema);

module.exports = Score;

const mongoose = require('mongoose');

const submissionSchema = mongoose.Schema(
  {
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Team',
    },
    hackathonId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Hackathon',
    },
    githubLink: {
      type: String,
      required: true,
    },
    demoLink: {
      type: String,
    },
    fileUrl: {
      type: String,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Submission = mongoose.model('Submission', submissionSchema);

module.exports = Submission;

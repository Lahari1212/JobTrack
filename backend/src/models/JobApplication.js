const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    position: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    status: {
      type: String,
      enum: [
        'Applied',
        'Interviewing',
        'Offer',
        'Rejected',
        'Accepted',
        'Withdrawn',
      ],
      default: 'Applied',
    },

    dateApplied: {
      type: Date,
      default: Date.now,
    },

    jobUrl: {
      type: String,
      trim: true,
      default: '',
      maxlength: 2000,
    },

    salary: {
      type: String,
      trim: true,
      default: '',
      maxlength: 100,
    },

    location: {
      type: String,
      trim: true,
      default: '',
      maxlength: 150,
    },

    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  'JobApplication',
  jobApplicationSchema
);
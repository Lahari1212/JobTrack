const mongoose = require('mongoose');
const JobApplication = require('../models/JobApplication');

// Fields that users are allowed to modify
const allowedFields = [
  'company',
  'position',
  'status',
  'dateApplied',
  'jobUrl',
  'salary',
  'location',
  'notes',
];

const getJobData = (body) => {
  const data = {};

  for (const field of allowedFields) {
    if (Object.hasOwn(body || {}, field)) {
      data[field] = body[field];
    }
  }

  return data;
};

// Handle validation errors
const handleError = (error, res, next) => {
  if (
    error.name === 'ValidationError' ||
    error.name === 'CastError'
  ) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  next(error);
};

// Create a job application
const createJob = async (req, res, next) => {
  try {
    const job = await JobApplication.create({
      ...getJobData(req.body),
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Job application created successfully',
      job,
    });
  } catch (error) {
    handleError(error, res, next);
  }
};

// Get all job applications with search, filter and sort
const getJobs = async (req, res, next) => {
  try {
    const { search, status, sort } = req.query;

    const query = {
      user: req.user._id,
    };

    // Search by company or position
    if (typeof search === 'string' && search.trim()) {
      const escaped = search.trim()
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      query.$or = [
        { company: { $regex: escaped, $options: 'i' } },
        { position: { $regex: escaped, $options: 'i' } },
      ];
    }

    // Filter by application status
    if (
      typeof status === 'string' &&
      status !== 'All' &&
      status
    ) {
      query.status = status;
    }

    // Sort job applications
    let sortOption = { createdAt: -1 };

    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'a-z') {
      sortOption = { company: 1 };
    } else if (sort === 'z-a') {
      sortOption = { company: -1 };
    }

    const jobs = await JobApplication.find(query)
      .sort(sortOption);

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single job application
const getJob = async (req, res, next) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job application ID',
      });
    }

    const job = await JobApplication.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    next(error);
  }
};

// Update a job application
const updateJob = async (req, res, next) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job application ID',
      });
    }

    const updates = getJobData(req.body);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields to update',
      });
    }

    const job = await JobApplication.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      { $set: updates },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job application updated successfully',
      job,
    });
  } catch (error) {
    handleError(error, res, next);
  }
};

// Delete a job application
const deleteJob = async (req, res, next) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job application ID',
      });
    }

    const job = await JobApplication.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job application deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
};
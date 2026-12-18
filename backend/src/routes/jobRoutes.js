const express = require('express');

const {
  createJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
} = require('../controllers/jobController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all job application routes
router.use(protect);

// Create and retrieve job applications
router.route('/')
  .post(createJob)
  .get(getJobs);

// Retrieve, update and delete a specific application
router.route('/:id')
  .get(getJob)
  .put(updateJob)
  .delete(deleteJob);

module.exports = router;
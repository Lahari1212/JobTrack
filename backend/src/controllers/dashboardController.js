const JobApplication = require('../models/JobApplication');

const getStats = async (req, res, next) => {
  try {
    const results = await JobApplication.aggregate([
      {
        $match: {
          user: req.user._id,
        },
      },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const stats = {
      total: 0,
      applied: 0,
      interviewing: 0,
      offer: 0,
      rejected: 0,
      accepted: 0,
      withdrawn: 0,
    };

    results.forEach((item) => {
      const status = item._id.toLowerCase();

      if (Object.hasOwn(stats, status) && status !== 'total') {
        stats[status] = item.count;
      }

      stats.total += item.count;
    });

    const recentJobs = await JobApplication.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats,
      recentJobs,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };
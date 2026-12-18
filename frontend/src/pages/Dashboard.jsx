import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BriefcaseBusiness,
  Send,
  CalendarDays,
  Award,
  CircleX,
  CircleCheck,
  Archive,
  Plus,
  ArrowRight,
} from 'lucide-react';

import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

const Dashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState({});
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get('/dashboard/stats');

        setStats(response.data.stats);
        setRecentJobs(response.data.recentJobs);

      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load dashboard.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    {
      title: 'Total Applications',
      value: stats.total,
      icon: BriefcaseBusiness,
      color: 'purple',
    },
    {
      title: 'Applied',
      value: stats.applied,
      icon: Send,
      color: 'blue',
    },
    {
      title: 'Interviewing',
      value: stats.interviewing,
      icon: CalendarDays,
      color: 'orange',
    },
    {
      title: 'Offers',
      value: stats.offer,
      icon: Award,
      color: 'green',
    },
    {
      title: 'Rejected',
      value: stats.rejected,
      icon: CircleX,
      color: 'red',
    },
    {
      title: 'Accepted',
      value: stats.accepted,
      icon: CircleCheck,
      color: 'teal',
    },
    {
      title: 'Withdrawn',
      value: stats.withdrawn,
      icon: Archive,
      color: 'gray',
    },
  ];

  if (loading) {
    return (
      <div className="loading-screen">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="dashboard">

      <div className="page-header">

        <div>
          <h1>Welcome back, {user?.name}!</h1>

          <p>
            Here's an overview of your job search progress.
          </p>
        </div>

        <Link to="/jobs/add" className="primary-btn">
          <Plus size={18} />
          Add Application
        </Link>

      </div>

      <div className="stats-grid">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={card.title}>

              <div className={`stat-icon ${card.color}`}>
                <Icon size={24} />
              </div>

              <p>{card.title}</p>

              <h2>{card.value ?? 0}</h2>

            </div>
          );
        })}

      </div>

      <section className="recent-applications">

        <div className="section-header">

          <div>
            <h2>Recent Applications</h2>
            <p>Your latest job applications</p>
          </div>

          <Link to="/jobs" className="view-all">
            View all <ArrowRight size={16} />
          </Link>

        </div>

        {recentJobs.length === 0 ? (

          <div className="empty-state">

            <BriefcaseBusiness size={40} />

            <h3>No applications yet</h3>

            <p>
              Add your first job application to get started.
            </p>

            <Link to="/jobs/add" className="primary-btn">
              Add Application
            </Link>

          </div>

        ) : (

          <div className="table-wrapper">

            <table className="jobs-table">

              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Status</th>
                  <th>Date Applied</th>
                </tr>
              </thead>

              <tbody>

                {recentJobs.map((job) => (
                  <tr key={job._id}>

                    <td>
                      <strong>{job.company}</strong>
                    </td>

                    <td>{job.position}</td>

                    <td>
                      <StatusBadge status={job.status} />
                    </td>

                    <td>
                      {new Date(job.dateApplied)
                        .toLocaleDateString('en-IN')}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  );
};

export default Dashboard;
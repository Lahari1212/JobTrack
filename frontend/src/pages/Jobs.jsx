import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BriefcaseBusiness,
} from 'lucide-react';

import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(null);

  const statuses = [
    'All',
    'Applied',
    'Interviewing',
    'Offer',
    'Rejected',
    'Accepted',
    'Withdrawn',
  ];

  useEffect(() => {
    const controller = new AbortController();

    const fetchJobs = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await api.get('/jobs', {
          params: { search, status, sort },
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setJobs(response.data.jobs);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.response?.data?.message ||
            'Unable to load applications.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(fetchJobs, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, status, sort]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmed) return;

    setDeleting(id);
    setError('');

    try {
      await api.delete(`/jobs/${id}`);

      setJobs((previous) =>
        previous.filter((job) => job._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete application.'
      );
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="jobs-page">

      <div className="page-header">
        <div>
          <h1>My Applications</h1>
          <p>Manage and track your job applications.</p>
        </div>

        <Link to="/jobs/add" className="primary-btn">
          <Plus size={18} />
          Add Application
        </Link>
      </div>

      <div className="filters-container">

        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search company or position..."
            aria-label="Search applications"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item === 'All' ? 'All Statuses' : item}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort applications"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="a-z">Company A-Z</option>
          <option value="z-a">Company Z-A</option>
        </select>

      </div>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {loading ? (

        <div className="loading-screen">
          Loading applications...
        </div>

      ) : jobs.length === 0 ? (

        <div className="empty-state">
          <BriefcaseBusiness size={45} />

          <h3>No applications found</h3>

          <p>
            Add a new application or change your filters.
          </p>

          <Link to="/jobs/add" className="primary-btn">
            Add Application
          </Link>
        </div>

      ) : (

        <div className="applications-container">

          <p className="results-count">
            Showing {jobs.length} application(s)
          </p>

          <div className="table-wrapper">

            <table className="jobs-table">

              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Date Applied</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {jobs.map((job) => (
                  <tr key={job._id}>

                    <td>
                      <strong>{job.company}</strong>
                    </td>

                    <td>{job.position}</td>

                    <td>{job.location || '—'}</td>

                    <td>
                      <StatusBadge status={job.status} />
                    </td>

                    <td>
                      {new Date(job.dateApplied)
                        .toLocaleDateString('en-IN')}
                    </td>

                    <td>
                      <div className="action-buttons">

                        <Link
                          to={`/jobs/edit/${job._id}`}
                          className="edit-btn"
                          title="Edit application"
                          aria-label={`Edit ${job.company} application`}
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          className="delete-btn"
                          title="Delete application"
                          aria-label={`Delete ${job.company} application`}
                          disabled={deleting !== null}
                          onClick={() => handleDelete(job._id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      )}

    </div>
  );
};

export default Jobs;
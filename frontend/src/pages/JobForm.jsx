import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import api from '../api/axios';

const getToday = () => {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
};

const JobForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    dateApplied: getToday(),
    jobUrl: '',
    salary: '',
    location: '',
    notes: '',
  });

  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [loadError, setLoadError] = useState(false);

  const statuses = [
    'Applied',
    'Interviewing',
    'Offer',
    'Rejected',
    'Accepted',
    'Withdrawn',
  ];

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const fetchJob = async () => {
      try {
        const response = await api.get(`/jobs/${id}`, {
          signal: controller.signal,
        });

        const job = response.data.job;

        if (controller.signal.aborted) return;

        setFormData({
          company: job.company || '',
          position: job.position || '',
          status: job.status || 'Applied',
          dateApplied: job.dateApplied?.slice(0, 10) || '',
          jobUrl: job.jobUrl || '',
          salary: job.salary || '',
          location: job.location || '',
          notes: job.notes || '',
        });

      } catch (err) {
        if (!controller.signal.aborted) {
          setLoadError(true);

          setError(
            err.response?.data?.message ||
            'Unable to load application.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchJob();

    return () => controller.abort();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.company.trim() || !formData.position.trim()) {
      setError('Company and position are required.');
      return;
    }

    if (formData.jobUrl) {
      try {
        const url = new URL(formData.jobUrl);

        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error('Invalid URL');
        }
      } catch {
        setError('Enter a valid HTTP or HTTPS job URL.');
        return;
      }
    }

    setSubmitting(true);

    try {
      if (isEdit) {
        await api.put(`/jobs/${id}`, formData);
      } else {
        await api.post('/jobs', formData);
      }

      navigate('/jobs');

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save application.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        Loading application...
      </div>
    );
  }

  if (loadError) {
    return (
      <div>
        <div className="error-message">{error}</div>

        <Link to="/jobs" className="secondary-btn">
          Back to Applications
        </Link>
      </div>
    );
  }

  return (
    <div className="job-form-page">

      <Link to="/jobs" className="back-link">
        <ArrowLeft size={18} />
        Back to Applications
      </Link>

      <div className="page-header">

        <div>
          <h1>
            {isEdit ? 'Edit Application' : 'Add Application'}
          </h1>

          <p>
            {isEdit
              ? 'Update your job application details.'
              : 'Keep track of a new career opportunity.'}
          </p>
        </div>

      </div>

      <div className="job-form-card">

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label htmlFor="company">Company Name *</label>

              <input
                id="company"
                name="company"
                type="text"
                placeholder="e.g. Google"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="position">Job Position *</label>

              <input
                id="position"
                name="position"
                type="text"
                placeholder="e.g. Software Engineer"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">Application Status</label>

              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dateApplied">Date Applied *</label>

              <input
                id="dateApplied"
                name="dateApplied"
                type="date"
                value={formData.dateApplied}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. Bengaluru"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="salary">Salary / Stipend</label>

              <input
                id="salary"
                name="salary"
                type="text"
                placeholder="e.g. 6 LPA"
                value={formData.salary}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="jobUrl">Job URL</label>

              <input
                id="jobUrl"
                name="jobUrl"
                type="url"
                placeholder="https://company.com/careers"
                value={formData.jobUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="notes">Notes</label>

              <textarea
                id="notes"
                name="notes"
                rows={5}
                placeholder="Interview details, preparation, follow-ups..."
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-actions">

            <Link to="/jobs" className="secondary-btn">
              Cancel
            </Link>

            <button
              type="submit"
              className="primary-btn"
              disabled={submitting}
            >
              <Save size={18} />

              {submitting
                ? 'Saving...'
                : isEdit
                  ? 'Save Changes'
                  : 'Add Application'}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default JobForm;
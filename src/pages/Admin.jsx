import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService, voteService } from '../services/api';
import '../styles/Admin.css';

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [candidateForm, setCandidateForm] = useState({
    name: '',
    party: '',
    position: '',
  });
  const navigate = useNavigate();

  const fetchStats = async () => {
    try {
      const response = await adminService.getStats();
      setStats(response.data);
    } catch (err) {
      setError('Failed to load stats');
    }
  };

  const fetchCandidates = async () => {
    try {
      const response = await voteService.getCandidates();
      setCandidates(response.data);
    } catch (err) {
      setError('Failed to load candidates');
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.role !== 'admin') {
      navigate('/voting');
      return;
    }

    fetchStats();
    fetchCandidates();
    setLoading(false);
  }, [navigate]);

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    try {
      await adminService.addCandidate(candidateForm);
      setCandidateForm({ name: '', party: '', position: '' });
      fetchStats();
      fetchCandidates();
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add candidate');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this candidate?')) return;
    try {
      await adminService.deleteCandidate(id);
      fetchCandidates();
      fetchStats();
      setError('');
    } catch (err) {
      setError('Failed to delete candidate');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading admin panel...</div>;

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats?.totalUsers || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Total Voters</h3>
          <p className="stat-number">{stats?.totalVoters || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Voting Percentage</h3>
          <p className="stat-number">{stats?.votingPercentage || 0}%</p>
        </div>
        <div className="stat-card">
          <h3>Total Votes</h3>
          <p className="stat-number">{stats?.totalVotes || 0}</p>
        </div>
      </div>

      <div className="admin-section">
        <h2>Add New Candidate</h2>
        <form onSubmit={handleAddCandidate} className="candidate-form">
          <input
            type="text"
            placeholder="Candidate Name"
            value={candidateForm.name}
            onChange={(e) => setCandidateForm({ ...candidateForm, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Party Name"
            value={candidateForm.party}
            onChange={(e) => setCandidateForm({ ...candidateForm, party: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Position"
            value={candidateForm.position}
            onChange={(e) => setCandidateForm({ ...candidateForm, position: e.target.value })}
            required
          />
          <button type="submit">Add Candidate</button>
        </form>
      </div>

      <div className="admin-section">
        <h2>Candidates List</h2>
        <table className="candidates-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Party</th>
              <th>Position</th>
              <th>Votes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate._id}>
                <td>{candidate.name}</td>
                <td>{candidate.party}</td>
                <td>{candidate.position}</td>
                <td>{candidate.votes}</td>
                <td>
                  <button 
                    onClick={() => handleDelete(candidate._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;


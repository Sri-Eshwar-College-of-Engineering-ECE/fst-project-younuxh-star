import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { voteService } from '../services/api';
import '../styles/Voting.css';

const Voting = () => {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.hasVoted) {
      setError('You have already voted!');
      setTimeout(() => navigate('/results'), 2000);
    }
    
    const fetchCandidates = async () => {
      try {
        const response = await voteService.getCandidates();
        setCandidates(response.data);
      } catch (err) {
        setError('Failed to load candidates');
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, [navigate]);

  const handleVote = async () => {
    if (!selectedCandidate) {
      setError('Please select a candidate');
      return;
    }

    try {
      await voteService.vote({
        candidateId: selectedCandidate._id,
        position: selectedCandidate.position,
      });
      setSuccess('Your vote has been recorded successfully!');
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      user.hasVoted = true;
      localStorage.setItem('user', JSON.stringify(user));
      setTimeout(() => navigate('/results'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record vote');
    }
  };

  if (loading) return <div className="loading">Loading candidates...</div>;

  return (
    <div className="voting-container">
      <h1>Cast Your Vote</h1>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <div className="candidates-grid">
        {candidates.map(candidate => (
          <div
            key={candidate._id}
            className={`candidate-card ${selectedCandidate?._id === candidate._id ? 'selected' : ''}`}
            onClick={() => setSelectedCandidate(candidate)}
          >
            <h3>{candidate.name}</h3>
            <p className="party">{candidate.party}</p>
            <p className="position">{candidate.position}</p>
            <input
              type="radio"
              name="candidate"
              checked={selectedCandidate?._id === candidate._id}
              onChange={() => setSelectedCandidate(candidate)}
            />
          </div>
        ))}
      </div>

      <button 
        className="vote-button" 
        onClick={handleVote}
        disabled={!selectedCandidate}
      >
        Submit Vote
      </button>

      <a href="/results" className="link">View Results</a>
    </div>
  );
};

export default Voting;

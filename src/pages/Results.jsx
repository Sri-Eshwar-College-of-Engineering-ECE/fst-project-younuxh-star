import React, { useState, useEffect } from 'react';
import { voteService } from '../services/api';
import '../styles/Results.css';

const Results = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await voteService.getResults();
        setResults(response.data);
      } catch (err) {
        setError('Failed to load results');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
    const interval = setInterval(fetchResults, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="loading">Loading results...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!results) return <div className="error-message">No results available</div>;

  return (
    <div className="results-container">
      <h1>Election Results</h1>
      <div className="total-votes">Total Votes: {results.totalVotes}</div>

      <div className="results-list">
        {results.results.map((candidate, index) => (
          <div key={candidate.id} className="result-item">
            <div className="rank">#{index + 1}</div>
            <div className="info">
              <h3>{candidate.name}</h3>
              <p className="party">{candidate.party} - {candidate.position}</p>
            </div>
            <div className="votes">{candidate.votes} votes</div>
            <div className="bar">
              <div 
                className="progress" 
                style={{ width: `${candidate.percentage}%` }}
              ></div>
            </div>
            <div className="percentage">{candidate.percentage}%</div>
          </div>
        ))}
      </div>

      <a href="/voting" className="link">Back to Voting</a>
    </div>
  );
};

export default Results;

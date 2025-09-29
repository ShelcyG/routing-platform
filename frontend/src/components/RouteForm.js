// frontend/src/components/RouteForm.js - Working version without Apollo
import React, { useState } from 'react';

const RouteForm = ({ onRouteFound }) => {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [mode, setMode] = useState('car');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!start || !end) {
      alert('Please enter both start and end locations');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Direct fetch to GraphQL endpoint
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: `
            query GetRoute($start: String!, $end: String!, $mode: String!) {
              route(start: $start, end: $end, mode: $mode) {
                distance
                duration
                mode
                steps
                coordinates
              }
            }
          `,
          variables: { start, end, mode }
        })
      });

      const result = await response.json();
      
      if (result.errors) {
        throw new Error(result.errors[0].message);
      }

      if (result.data && result.data.route) {
        onRouteFound(result.data.route);
      } else {
        throw new Error('No route found');
      }

    } catch (err) {
      console.error('Error getting route:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="route-form">
      <h2>Find Your Route</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Start Location:</label>
          <input
            type="text"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            placeholder="Enter starting address (e.g., New York, NY)"
            required
          />
        </div>

        <div className="form-group">
          <label>End Location:</label>
          <input
            type="text"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            placeholder="Enter destination address (e.g., Boston, MA)"
            required
          />
        </div>

        <div className="form-group">
          <label>Transportation Mode:</label>
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="car">Car</option>
            <option value="bike">Bicycle</option>
            <option value="walk">Walking</option>
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Finding Route...' : 'Get Route'}
        </button>
      </form>

      {loading && (
        <div style={{padding: '10px', background: '#e3f2fd', margin: '10px 0'}}>
          Searching for route...
        </div>
      )}

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
};

export default RouteForm;
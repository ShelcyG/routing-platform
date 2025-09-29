// frontend/src/components/RouteDisplay.js
import React from 'react';

const RouteDisplay = ({ route }) => {
  if (!route) {
    return (
      <div style={{
        padding: '30px', 
        textAlign: 'center', 
        color: '#999',
        background: '#f8f9fa',
        borderRadius: '10px',
        marginTop: '20px'
      }}>
        <p style={{fontSize: '18px', margin: 0}}>
          👆 Enter your start and end locations above to find a route
        </p>
      </div>
    );
  }

  return (
    <div className="route-display">
      <h3>✅ Route Found!</h3>
      <div className="route-summary">
        <p><strong>🚗 Distance:</strong> {route.distance.toFixed(2)} km ({(route.distance * 0.621371).toFixed(2)} miles)</p>
        <p><strong>⏱️ Duration:</strong> {route.duration.toFixed(0)} minutes ({(route.duration / 60).toFixed(1)} hours)</p>
        <p><strong>🚦 Mode:</strong> {route.mode.charAt(0).toUpperCase() + route.mode.slice(1)}</p>
      </div>

      <div className="route-steps">
        <h4>📍 Turn-by-Turn Directions:</h4>
        <ol>
          {route.steps && route.steps.length > 0 ? (
            route.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))
          ) : (
            <li>No detailed directions available</li>
          )}
        </ol>
      </div>
    </div>
  );
};

export default RouteDisplay;
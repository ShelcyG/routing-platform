// frontend/src/App.js
import React, { useState } from 'react';
import RouteForm from './components/RouteForm';
import RouteDisplay from './components/RouteDisplay';
import './App.css';

function App() {
  const [currentRoute, setCurrentRoute] = useState(null);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🗺️ Routing Platform</h1>
        <p>Find the best route for your journey</p>
      </header>
      
      <main className="main-content">
        <div className="container">
          <RouteForm onRouteFound={setCurrentRoute} />
          <RouteDisplay route={currentRoute} />
        </div>
      </main>
    </div>
  );
}

export default App;
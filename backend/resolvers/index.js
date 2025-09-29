// backend/resolvers/index.js
const axios = require('axios');

const resolvers = {
  Query: {
    route: async (_, { start, end, mode }) => {
      console.log('=================================');
      console.log('🚗 ROUTE REQUEST RECEIVED');
      console.log('Start:', start);
      console.log('End:', end);
      console.log('Mode:', mode);
      console.log('API Key present:', !!process.env.OPENROUTE_API_KEY);
      console.log('=================================');
      
      // Check if API key exists
      if (!process.env.OPENROUTE_API_KEY) {
        console.error('❌ ERROR: OPENROUTE_API_KEY not found in .env file');
        throw new Error('OpenRouteService API key not configured. Please add OPENROUTE_API_KEY to your .env file');
      }

      try {
        console.log('🔍 Step 1: Geocoding start location:', start);
        const startCoords = await geocodeAddress(start);
        console.log('✅ Start coordinates:', startCoords);
        
        console.log('🔍 Step 2: Geocoding end location:', end);
        const endCoords = await geocodeAddress(end);
        console.log('✅ End coordinates:', endCoords);
        
        console.log('🗺️  Step 3: Getting route from OpenRouteService...');
        const route = await getRoute(startCoords, endCoords, mode);
        console.log('✅ Route found successfully!');
        console.log('   Distance:', route.distance.toFixed(2), 'km');
        console.log('   Duration:', route.duration.toFixed(2), 'minutes');
        console.log('   Steps:', route.steps.length, 'directions');
        console.log('=================================');
        
        return {
          distance: route.distance,
          duration: route.duration,
          mode: mode,
          steps: route.steps,
          coordinates: route.coordinates
        };
        
      } catch (error) {
        console.error('=================================');
        console.error('❌ ERROR OCCURRED');
        console.error('Error type:', error.name);
        console.error('Error message:', error.message);
        if (error.response) {
          console.error('API Status:', error.response.status);
          console.error('API Response:', JSON.stringify(error.response.data, null, 2));
        }
        console.error('=================================');
        throw error;
      }
    },
    
    userPreferences: async (_, { userId }) => {
      console.log('👤 User preferences requested for:', userId);
      return {
        id: "1",
        userId: userId,
        preferredMode: "car",
        createdAt: new Date().toISOString()
      };
    }
  },

  Mutation: {
    updateUserPreferences: async (_, { userId, mode }) => {
      console.log('✏️  Updating preferences: User', userId, 'prefers', mode);
      return {
        id: "1",
        userId: userId,
        preferredMode: mode,
        createdAt: new Date().toISOString()
      };
    }
  }
};

// Helper function to geocode addresses
async function geocodeAddress(address) {
  try {
    const response = await axios.get(
      'https://api.openrouteservice.org/geocode/search',
      {
        params: {
          api_key: process.env.OPENROUTE_API_KEY,
          text: address,
          limit: 1
        },
        timeout: 10000 // 10 second timeout
      }
    );
    
    console.log('   Geocoding response status:', response.status);
    
    if (!response.data || !response.data.features || response.data.features.length === 0) {
      throw new Error(`Address not found: "${address}". Please use a more specific address (e.g., "New York, NY, USA")`);
    }
    
    const coords = response.data.features[0].geometry.coordinates;
    const placeName = response.data.features[0].properties.label;
    console.log('   Found:', placeName);
    
    return coords;
    
  } catch (error) {
    if (error.response) {
      if (error.response.status === 401) {
        throw new Error('Invalid OpenRouteService API key. Please check your .env file');
      }
      if (error.response.status === 403) {
        throw new Error('OpenRouteService API key forbidden. Check your key permissions');
      }
      if (error.response.status === 429) {
        throw new Error('OpenRouteService rate limit exceeded. Try again in a few moments');
      }
    }
    throw error;
  }
}

// Helper function to get route
async function getRoute(startCoords, endCoords, mode) {
  const modeMap = {
    car: 'driving-car',
    bike: 'cycling-regular',
    walk: 'foot-walking'
  };

  const routeMode = modeMap[mode] || 'driving-car';
  console.log('   Using mode:', routeMode);

  try {
    const response = await axios.post(
      `https://api.openrouteservice.org/v2/directions/${routeMode}`,
      {
        coordinates: [startCoords, endCoords],
        format: 'json',
        instructions: true
      },
      {
        headers: {
          'Authorization': process.env.OPENROUTE_API_KEY,
          'Content-Type': 'application/json'
        },
        timeout: 15000 // 15 second timeout
      }
    );

    console.log('   Directions response status:', response.status);

    if (!response.data || !response.data.routes || response.data.routes.length === 0) {
      throw new Error('No route found between these locations. Try different addresses or transportation mode');
    }

    const route = response.data.routes[0];
    
    // Extract turn-by-turn instructions
    const steps = route.segments[0].steps.map(step => step.instruction);
    
    return {
      distance: route.summary.distance / 1000, // Convert meters to km
      duration: route.summary.duration / 60, // Convert seconds to minutes
      steps: steps,
      coordinates: route.geometry.coordinates
    };
    
  } catch (error) {
    if (error.response) {
      if (error.response.status === 401) {
        throw new Error('Invalid OpenRouteService API key for directions');
      }
      if (error.response.status === 404) {
        throw new Error('Route not found. Try different locations or transportation mode');
      }
      if (error.response.status === 429) {
        throw new Error('OpenRouteService rate limit exceeded. Try again in a few moments');
      }
    }
    throw error;
  }
}

module.exports = resolvers;
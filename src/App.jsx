import React, { useState, useEffect } from 'react';
import {
  Cloud,
  Search,
  MapPin,
  Thermometer,
  Wind,
  Droplets,
  Calendar,
  History,
  Waves,
  Sun,
  LayoutDashboard,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import WeatherService from './WeatherService';

// Sub-components
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Forecast from './components/Forecast';
import Historical from './components/Historical';
import Marine from './components/Marine';

function App() {
  const [activeTab, setActiveTab] = useState('current');
  const [searchQuery, setSearchQuery] = useState('New York');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeatherData = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const data = await WeatherService.getWeather(query);
      if (data.error) {
        setError(data.error.info || 'Location not found');
      } else {
        setWeatherData(data);
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please check your connection or API key.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData(searchQuery);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchWeatherData(searchQuery);
    }
  };

  const renderContent = () => {
    if (loading) return <div className="loading-spinner">Loading...</div>;
    if (error) return <div className="error-message">Error: {error}</div>;
    if (!weatherData) return null;

    switch (activeTab) {
      case 'current':
        return <Dashboard data={weatherData} />;
      case 'forecast':
        return <Forecast query={searchQuery} />;
      case 'historical':
        return <Historical query={searchQuery} />;
      case 'marine':
        return <Marine query={searchQuery} />;
      default:
        return <Dashboard data={weatherData} />;
    }
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="dashboard scrollbar-hide">
          <header className="weather-header">
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>Welcome back, Explorer</p>
              <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Perspective</h1>
            </div>

            <form onSubmit={handleSearch} className="search-container">
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="text"
                  className="search-input"
                  style={{ paddingLeft: '48px' }}
                  placeholder="Search city, country..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button type="submit" className="search-btn">Update</button>
            </form>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (weatherData?.location?.name || '')}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;

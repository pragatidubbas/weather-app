import React, { useState, useEffect } from 'react';
import { Calendar, Activity } from 'lucide-react';
import WeatherService from '../WeatherService';

const Forecast = ({ query }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await WeatherService.getForecast(query);
                if (result.error) {
                    setError(result.error.info || 'Forecast data unavailable on this plan.');
                } else {
                    setData(result);
                }
            } catch (err) {
                setError('Failed to fetch forecast.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [query]);

    if (loading) return <div className="glass-card glass-effect">Loading forecast...</div>;
    if (error) return (
        <div className="glass-card glass-effect" style={{ padding: '40px', textAlign: 'center' }}>
            <Activity size={48} color="var(--accent-rose)" style={{ marginBottom: '20px' }} />
            <h3>Access Restricted</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>{error}</p>
            <button className="search-btn" style={{ marginTop: '24px' }}>Upgrade to SaaS Pro</button>
        </div>
    );

    return (
        <div className="animate-fade-in">
            <h2>7-Day Performance Forecast</h2>
            <div className="forecast-grid">
                {data.forecast && Object.entries(data.forecast).map(([date, day]) => (
                    <div key={date} className="glass-card glass-effect" style={{ textAlign: 'center' }}>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>{date}</p>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, margin: '16px 0' }}>{day.avgtemp}°C</div>
                        <p style={{ fontSize: '0.9rem' }}>{day.astro.sunrise}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Forecast;

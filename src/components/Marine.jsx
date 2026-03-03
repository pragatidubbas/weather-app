import React, { useState, useEffect } from 'react';
import { Waves, Droplet, Wind } from 'lucide-react';
import WeatherService from '../WeatherService';

const Marine = ({ query }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await WeatherService.getMarine(query);
                if (result.error) {
                    setError(result.error.info || 'Marine data unavailable.');
                } else {
                    setData(result);
                }
            } catch (err) {
                setError('Failed to fetch marine data.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [query]);

    if (loading) return <div className="glass-card glass-effect">Charting the waters...</div>;
    if (error) return (
        <div className="glass-card glass-effect" style={{ padding: '40px', textAlign: 'center' }}>
            <Waves size={48} color="var(--accent-teal)" style={{ marginBottom: '20px' }} />
            <h3>Maritime Intelligence</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>{error}</p>
            <div style={{ marginTop: '24px', padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'inline-block' }}>
                Status: <span className="status-badge status-teal">Enterprise Feature</span>
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in">
            <h2>Oceanic Intelligence</h2>
            <div className="marine-grid">
                {/* Render marine data if available */}
            </div>
        </div>
    );
};

export default Marine;

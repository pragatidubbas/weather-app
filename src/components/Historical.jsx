import React, { useState, useEffect } from 'react';
import { History, Calendar } from 'lucide-react';
import WeatherService from '../WeatherService';

const Historical = ({ query }) => {
    const [date, setDate] = useState('2015-01-21'); // Example date
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await WeatherService.getHistorical(query, date);
            if (result.error) {
                setError(result.error.info || 'Historical data unavailable.');
            } else {
                setData(result);
            }
        } catch (err) {
            setError('Failed to fetch historical data.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [query]);

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h2>Time Capsule: History Search</h2>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <input
                        type="date"
                        className="search-input"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                    <button className="search-btn" onClick={fetchData}>Analyze</button>
                </div>
            </div>

            {loading ? (
                <div className="glass-card glass-effect">Retrieving records...</div>
            ) : error ? (
                <div className="glass-card glass-effect" style={{ padding: '40px', textAlign: 'center' }}>
                    <History size={48} color="var(--accent-purple)" style={{ marginBottom: '20px' }} />
                    <h3>Historical Archive Locked</h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>{error}</p>
                </div>
            ) : data ? (
                <div className="glass-card glass-effect">
                    <h3>Records for {date}</h3>
                    {/* Render historical data here if available */}
                </div>
            ) : null}
        </div>
    );
};

export default Historical;

import React from 'react';
import { Thermometer, Wind, Droplets, Sun, MapPin, Navigation } from 'lucide-react';

const Dashboard = ({ data }) => {
    const { current, location } = data;

    return (
        <div className="animate-fade-in">
            <div className="weather-main-grid">
                {/* Main Temperature Card */}
                <div className="glass-card glass-effect" style={{ gridColumn: 'span 2', padding: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-teal)' }}>
                            <MapPin size={18} />
                            <span style={{ fontWeight: 600, letterSpacing: '1px' }}>{location.name}, {location.country}</span>
                        </div>
                        <h1 className="temp">{current.temperature}°</h1>
                        <p className="desc">{current.weather_descriptions[0]}</p>
                        <div style={{ marginTop: '24px', display: 'flex', gap: '24px' }}>
                            <div style={{ opacity: 0.8 }}>Feels like <span style={{ color: 'white', fontWeight: 600 }}>{current.feelslike}°</span></div>
                            <div style={{ opacity: 0.8 }}>Local time <span style={{ color: 'white', fontWeight: 600 }}>{location.localtime.split(' ')[1]}</span></div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <img
                            src={current.weather_icons[0]}
                            alt="weather icon"
                            style={{ width: '120px', filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.3))' }}
                        />
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="glass-card glass-effect">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Wind size={20} color="var(--accent-teal)" />
                        <span style={{ color: 'var(--text-secondary)' }}>Wind Speed</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700 }}>{current.wind_speed} <span style={{ fontSize: '1rem', fontWeight: 400 }}>km/h</span></div>
                    <div style={{ marginTop: '8px', color: 'var(--accent-teal)', fontSize: '0.9rem' }}>
                        Direction: {current.wind_dir} ({current.wind_degree}°)
                    </div>
                </div>

                <div className="glass-card glass-effect">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Droplets size={20} color="var(--accent-teal)" />
                        <span style={{ color: 'var(--text-secondary)' }}>Humidity</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700 }}>{current.humidity} <span style={{ fontSize: '1rem', fontWeight: 400 }}>%</span></div>
                    <div style={{ marginTop: '8px', color: 'var(--accent-teal)', fontSize: '0.9rem' }}>
                        Precipitation: {current.precip}mm
                    </div>
                </div>

                <div className="glass-card glass-effect">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Sun size={20} color="var(--accent-teal)" />
                        <span style={{ color: 'var(--text-secondary)' }}>Visibility</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700 }}>{current.visibility} <span style={{ fontSize: '1rem', fontWeight: 400 }}>km</span></div>
                    <div style={{ marginTop: '8px', color: 'var(--accent-teal)', fontSize: '0.9rem' }}>
                        UV Index: {current.uv_index}
                    </div>
                </div>

                <div className="glass-card glass-effect">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Navigation size={20} color="var(--accent-teal)" />
                        <span style={{ color: 'var(--text-secondary)' }}>Pressure</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700 }}>{current.pressure} <span style={{ fontSize: '1rem', fontWeight: 400 }}>hPa</span></div>
                    <div style={{ marginTop: '8px', color: 'var(--accent-teal)', fontSize: '0.9rem' }}>
                        Stable atmosphere
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

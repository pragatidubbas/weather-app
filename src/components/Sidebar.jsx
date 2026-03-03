import React from 'react';
import {
    LayoutDashboard,
    Calendar,
    History,
    Waves,
    MapPin,
    Settings,
    HelpCircle,
    CloudRain
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'current', icon: LayoutDashboard, label: 'Current' },
        { id: 'forecast', icon: Calendar, label: 'Forecast' },
        { id: 'historical', icon: History, label: 'Historical' },
        { id: 'marine', icon: Waves, label: 'Marine' },
    ];

    return (
        <aside className="sidebar glass-effect">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', padding: '0 12px' }}>
                <div style={{ backgroundColor: 'var(--accent-teal)', padding: '8px', borderRadius: '12px' }}>
                    <CloudRain size={24} color="#020617" />
                </div>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>SkyCast</h2>
            </div>

            <nav style={{ flex: 1 }}>
                <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-secondary)', marginBottom: '16px', padding: '0 12px' }}>
                    Overview
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {menuItems.map((item) => (
                        <div
                            key={item.id}
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </nav>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
                <div className="nav-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </div>
                <div className="nav-item">
                    <HelpCircle size={20} />
                    <span>Support</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Users } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="nav">
            <Link to="/dashboard" className="nav-logo" style={{ textDecoration: 'none' }}>TEAMHUB</Link>
            <div className="nav-links">
                {user && (
                    <>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={18} />
                            <span>{user.name || user.email}</span>
                            <span className={`badge badge-${user.role.toLowerCase()}`}>{user.role}</span>
                        </div>
                        <button onClick={handleLogout} className="btn btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto', margin: 0 }}>
                            <LogOut size={18} />
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

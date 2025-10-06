import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ setSidebarOpen }) => {
    const { user, logout } = useAuth();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
    };

    return (
        <header className="bg-white shadow-sm border-bottom">
            <div className="d-flex align-items-center justify-content-between px-4 py-3">
                <div className="d-flex align-items-center">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="btn btn-outline-secondary d-lg-none me-3"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                    <h1 className="h4 fw-bold text-dark mb-0">Dashboard</h1>
                </div>

                <div className="d-flex align-items-center">
                    {/* Notifications */}
                    <button className="btn btn-outline-secondary position-relative me-3">
                        <svg
                            width="20"
                            height="20"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 17h5l-5 5-5-5h5V12h5v5z"
                            />
                        </svg>
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.5rem', padding: '0.25em' }}>
                            <span className="visually-hidden">New alerts</span>
                        </span>
                    </button>

                    {/* User Profile Dropdown */}
                    <div className="dropdown">
                        <button
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded={dropdownOpen}
                        >
                            <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center me-2" style={{ width: '32px', height: '32px' }}>
                                <span className="text-white fw-medium small">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <span className="d-none d-md-block fw-medium">
                                {user?.name}
                            </span>
                        </button>

                        <ul className={`dropdown-menu dropdown-menu-end ${dropdownOpen ? 'show' : ''}`}>
                            <li>
                                <div className="dropdown-header small text-muted">
                                    {user?.email}
                                </div>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <li>
                                <button className="dropdown-item">
                                    Profile
                                </button>
                            </li>
                            <li>
                                <button className="dropdown-item">
                                    Settings
                                </button>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="dropdown-item"
                                >
                                    Sign out
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
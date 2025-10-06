import React from 'react';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const navigation = [
        { name: 'Dashboard', href: '#', icon: '📊', current: true },
        { name: 'Users', href: '#', icon: '👥', current: false },
        { name: 'Posts', href: '#', icon: '📝', current: false },
        { name: 'Analytics', href: '#', icon: '📈', current: false },
        { name: 'Settings', href: '#', icon: '⚙️', current: false },
        { name: 'Help', href: '#', icon: '❓', current: false },
    ];

    return (
        <>
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-lg-none"
                    style={{ zIndex: 1040, backgroundColor: 'rgba(0,0,0,0.5)' }}
                    onClick={() => setSidebarOpen(false)}
                >
                </div>
            )}

            {/* Sidebar */}
            <div
                className="bg-white shadow-lg d-flex flex-column d-lg-block"
                style={{
                    width: '250px',
                    height: '100vh',
                    position: window.innerWidth >= 992 ? 'static' : 'fixed',
                    top: 0,
                    left: 0,
                    zIndex: 1050,
                    transform: window.innerWidth >= 992 ? 'none' : (sidebarOpen ? 'translateX(0)' : 'translateX(-100%)'),
                    transition: 'transform 0.3s ease-in-out'
                }}
            >
                <div className="d-flex align-items-center justify-content-center bg-primary text-white" style={{ height: '64px' }}>
                    <h2 className="h5 fw-bold mb-0">MyApp</h2>
                </div>

                <nav className="flex-fill p-3">
                    <ul className="nav nav-pills flex-column">
                        {navigation.map((item) => (
                            <li key={item.name} className="nav-item mb-1">
                                <a
                                    href={item.href}
                                    className={`nav-link d-flex align-items-center ${
                                        item.current
                                            ? 'active'
                                            : 'text-dark'
                                    }`}
                                >
                                    <span style={{ fontSize: '1.25rem' }} className="me-3">{item.icon}</span>
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="p-3 mt-auto">
                    <div className="card bg-light">
                        <div className="card-body p-3">
                            <p className="small text-muted mb-2">Need help?</p>
                            <button className="btn btn-link btn-sm p-0 text-primary">
                                Contact Support
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
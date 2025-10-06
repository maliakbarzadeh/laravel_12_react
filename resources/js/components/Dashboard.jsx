import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import Sidebar from './Sidebar';
import DashboardStats from './DashboardStats';
import RecentActivity from './RecentActivity';

const Dashboard = () => {
    const { user } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="d-flex bg-light" style={{ height: '100vh' }}>
            {/* Sidebar */}
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            {/* Main Content */}
            <div className="flex-fill d-flex flex-column overflow-hidden">
                <Header setSidebarOpen={setSidebarOpen} />
                
                <main className="flex-fill overflow-auto bg-light">
                    <div className="container-fluid p-4">
                        <div className="mb-4">
                            <h1 className="h3 fw-bold text-dark">
                                Welcome back, {user?.name}!
                            </h1>
                            <p className="text-muted">
                                Here's what's happening with your dashboard today.
                            </p>
                        </div>

                        {/* Dashboard Stats */}
                        <DashboardStats />

                        {/* Charts and Recent Activity */}
                        <div className="row g-4 mt-2">
                            {/* Chart Section */}
                            <div className="col-lg-6">
                                <div className="card shadow-sm h-100">
                                    <div className="card-body">
                                        <h3 className="card-title h5 fw-semibold mb-4">
                                            Performance Overview
                                        </h3>
                                        <div className="d-flex align-items-center justify-content-center border border-2 border-dashed rounded" style={{ height: '250px' }}>
                                            <div className="text-center">
                                                <div style={{ fontSize: '3rem' }} className="mb-2">📊</div>
                                                <p className="text-muted">Chart would go here</p>
                                                <p className="small text-muted">
                                                    Integration with Chart.js or similar
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity */}
                            <div className="col-lg-6">
                                <RecentActivity />
                            </div>
                        </div>

                        {/* Additional Dashboard Content */}
                        <div className="row g-4 mt-2">
                            <div className="col-md-6 col-xl-4">
                                <div className="card shadow-sm h-100">
                                    <div className="card-body">
                                        <h3 className="card-title h5 fw-semibold mb-4">
                                            Quick Actions
                                        </h3>
                                        <div className="d-grid gap-3">
                                            <button className="btn btn-outline-primary text-start p-3">
                                                <div className="d-flex align-items-center">
                                                    <div style={{ fontSize: '1.5rem' }} className="me-3">📝</div>
                                                    <div>
                                                        <h4 className="fw-medium mb-1">Create New Post</h4>
                                                        <p className="small text-muted mb-0">Start writing a new blog post</p>
                                                    </div>
                                                </div>
                                            </button>
                                            <button className="btn btn-outline-success text-start p-3">
                                                <div className="d-flex align-items-center">
                                                    <div style={{ fontSize: '1.5rem' }} className="me-3">👥</div>
                                                    <div>
                                                        <h4 className="fw-medium mb-1">Manage Users</h4>
                                                        <p className="small text-muted mb-0">Add or edit user accounts</p>
                                                    </div>
                                                </div>
                                            </button>
                                            <button className="btn btn-outline-info text-start p-3">
                                                <div className="d-flex align-items-center">
                                                    <div style={{ fontSize: '1.5rem' }} className="me-3">⚙️</div>
                                                    <div>
                                                        <h4 className="fw-medium mb-1">Settings</h4>
                                                        <p className="small text-muted mb-0">Configure your preferences</p>
                                                    </div>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 col-xl-4">
                                <div className="card shadow-sm h-100">
                                    <div className="card-body">
                                        <h3 className="card-title h5 fw-semibold mb-4">
                                            System Status
                                        </h3>
                                        <div className="d-grid gap-3">
                                            <div className="d-flex align-items-center justify-content-between">
                                                <span className="text-muted">Server Status</span>
                                                <span className="badge bg-success">
                                                    Online
                                                </span>
                                            </div>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <span className="text-muted">Database</span>
                                                <span className="badge bg-success">
                                                    Connected
                                                </span>
                                            </div>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <span className="text-muted">Cache</span>
                                                <span className="badge bg-warning">
                                                    Warming
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 col-xl-4">
                                <div className="card shadow-sm h-100">
                                    <div className="card-body">
                                        <h3 className="card-title h5 fw-semibold mb-4">
                                            Account Info
                                        </h3>
                                        <div className="d-grid gap-3">
                                            <div>
                                                <label className="small text-muted">Name</label>
                                                <p className="fw-medium mb-0">{user?.name}</p>
                                            </div>
                                            <div>
                                                <label className="small text-muted">Email</label>
                                                <p className="fw-medium mb-0">{user?.email}</p>
                                            </div>
                                            <div>
                                                <label className="small text-muted">Role</label>
                                                <p className="fw-medium mb-0">Administrator</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
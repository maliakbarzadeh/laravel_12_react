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
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header setSidebarOpen={setSidebarOpen} />
                
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                    <div className="container mx-auto px-6 py-8">
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">
                                Welcome back, {user?.name}!
                            </h1>
                            <p className="text-gray-600 mt-2">
                                Here's what's happening with your dashboard today.
                            </p>
                        </div>

                        {/* Dashboard Stats */}
                        <DashboardStats />

                        {/* Charts and Recent Activity */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                            {/* Chart Section */}
                            <div className="bg-white rounded-lg shadow p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    Performance Overview
                                </h3>
                                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                                    <div className="text-center">
                                        <div className="text-4xl mb-2">📊</div>
                                        <p className="text-gray-500">Chart would go here</p>
                                        <p className="text-sm text-gray-400 mt-1">
                                            Integration with Chart.js or similar
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity */}
                            <RecentActivity />
                        </div>

                        {/* Additional Dashboard Content */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
                            <div className="bg-white rounded-lg shadow p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    Quick Actions
                                </h3>
                                <div className="space-y-3">
                                    <button className="w-full text-left p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
                                        <div className="flex items-center">
                                            <div className="text-2xl mr-3">📝</div>
                                            <div>
                                                <h4 className="font-medium text-gray-900">Create New Post</h4>
                                                <p className="text-sm text-gray-500">Start writing a new blog post</p>
                                            </div>
                                        </div>
                                    </button>
                                    <button className="w-full text-left p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors">
                                        <div className="flex items-center">
                                            <div className="text-2xl mr-3">👥</div>
                                            <div>
                                                <h4 className="font-medium text-gray-900">Manage Users</h4>
                                                <p className="text-sm text-gray-500">Add or edit user accounts</p>
                                            </div>
                                        </div>
                                    </button>
                                    <button className="w-full text-left p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors">
                                        <div className="flex items-center">
                                            <div className="text-2xl mr-3">⚙️</div>
                                            <div>
                                                <h4 className="font-medium text-gray-900">Settings</h4>
                                                <p className="text-sm text-gray-500">Configure your preferences</p>
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    System Status
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Server Status</span>
                                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                            Online
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Database</span>
                                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                            Connected
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Cache</span>
                                        <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                                            Warming
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    Account Info
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-sm text-gray-500">Name</label>
                                        <p className="font-medium text-gray-900">{user?.name}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-500">Email</label>
                                        <p className="font-medium text-gray-900">{user?.email}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-500">Role</label>
                                        <p className="font-medium text-gray-900">Administrator</p>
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
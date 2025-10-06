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
                    className="fixed inset-0 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                >
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75"></div>
                </div>
            )}

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-center h-16 bg-indigo-600">
                    <h2 className="text-white text-xl font-bold">MyApp</h2>
                </div>

                <nav className="mt-8 px-4">
                    <ul className="space-y-2">
                        {navigation.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                                        item.current
                                            ? 'bg-indigo-100 text-indigo-700'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                >
                                    <span className="text-xl mr-3">{item.icon}</span>
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="absolute bottom-0 w-full p-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-2">Need help?</p>
                        <button className="text-sm text-indigo-600 hover:text-indigo-500 font-medium">
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
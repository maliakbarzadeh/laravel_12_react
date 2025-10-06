import React from 'react';

const DashboardStats = () => {
    const stats = [
        {
            name: 'Total Users',
            value: '2,651',
            change: '+12%',
            changeType: 'positive',
            icon: '👥',
        },
        {
            name: 'Revenue',
            value: '$45,231',
            change: '+8.2%',
            changeType: 'positive',
            icon: '💰',
        },
        {
            name: 'Orders',
            value: '1,423',
            change: '-3.1%',
            changeType: 'negative',
            icon: '📦',
        },
        {
            name: 'Conversion Rate',
            value: '3.24%',
            change: '+0.5%',
            changeType: 'positive',
            icon: '📈',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
                <div
                    key={stat.name}
                    className="bg-white rounded-lg shadow p-6 border border-gray-200"
                >
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <div className="text-3xl">{stat.icon}</div>
                        </div>
                        <div className="ml-4 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">
                                    {stat.name}
                                </dt>
                                <dd className="flex items-baseline">
                                    <div className="text-2xl font-semibold text-gray-900">
                                        {stat.value}
                                    </div>
                                    <div
                                        className={`ml-2 flex items-baseline text-sm font-semibold ${
                                            stat.changeType === 'positive'
                                                ? 'text-green-600'
                                                : 'text-red-600'
                                        }`}
                                    >
                                        {stat.changeType === 'positive' ? (
                                            <svg
                                                className="self-center flex-shrink-0 h-4 w-4"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                className="self-center flex-shrink-0 h-4 w-4"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        )}
                                        <span className="sr-only">
                                            {stat.changeType === 'positive' ? 'Increased' : 'Decreased'} by
                                        </span>
                                        {stat.change}
                                    </div>
                                </dd>
                            </dl>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DashboardStats;
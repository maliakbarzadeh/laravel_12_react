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
        <div className="row g-4">
            {stats.map((stat) => (
                <div key={stat.name} className="col-sm-6 col-lg-3">
                    <div className="card shadow-sm border h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="flex-shrink-0">
                                    <div style={{ fontSize: '2.5rem' }}>{stat.icon}</div>
                                </div>
                                <div className="ms-3 flex-fill">
                                    <div>
                                        <dt className="small fw-medium text-muted text-truncate">
                                            {stat.name}
                                        </dt>
                                        <dd className="d-flex align-items-baseline mb-0">
                                            <div className="h4 fw-semibold text-dark mb-0">
                                                {stat.value}
                                            </div>
                                            <div
                                                className={`ms-2 d-flex align-items-baseline small fw-semibold ${
                                                    stat.changeType === 'positive'
                                                        ? 'text-success'
                                                        : 'text-danger'
                                                }`}
                                            >
                                                {stat.changeType === 'positive' ? (
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        fill="currentColor"
                                                        viewBox="0 0 20 20"
                                                        className="align-self-center flex-shrink-0"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                ) : (
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        fill="currentColor"
                                                        viewBox="0 0 20 20"
                                                        className="align-self-center flex-shrink-0"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                )}
                                                <span className="visually-hidden">
                                                    {stat.changeType === 'positive' ? 'Increased' : 'Decreased'} by
                                                </span>
                                                {stat.change}
                                            </div>
                                        </dd>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DashboardStats;
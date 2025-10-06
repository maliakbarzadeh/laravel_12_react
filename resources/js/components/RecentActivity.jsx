import React from 'react';

const RecentActivity = () => {
    const activities = [
        {
            id: 1,
            user: 'John Doe',
            action: 'created a new post',
            time: '2 minutes ago',
            avatar: 'JD',
            color: '#0d6efd', // Bootstrap primary
        },
        {
            id: 2,
            user: 'Jane Smith',
            action: 'updated user profile',
            time: '1 hour ago',
            avatar: 'JS',
            color: '#198754', // Bootstrap success
        },
        {
            id: 3,
            user: 'Mike Johnson',
            action: 'deleted a comment',
            time: '3 hours ago',
            avatar: 'MJ',
            color: '#dc3545', // Bootstrap danger
        },
        {
            id: 4,
            user: 'Sarah Wilson',
            action: 'uploaded new images',
            time: '5 hours ago',
            avatar: 'SW',
            color: '#6f42c1', // Bootstrap purple
        },
        {
            id: 5,
            user: 'David Brown',
            action: 'changed settings',
            time: '1 day ago',
            avatar: 'DB',
            color: '#fd7e14', // Bootstrap warning orange
        },
    ];

    return (
        <div className="card shadow-sm h-100">
            <div className="card-body">
                <h3 className="card-title h5 fw-semibold mb-4">
                    Recent Activity
                </h3>
                <div className="overflow-auto">
                    <ul className="list-unstyled mb-0">
                        {activities.map((activity, activityIdx) => (
                            <li key={activity.id} className="position-relative pb-4">
                                {activityIdx !== activities.length - 1 && (
                                    <span
                                        className="position-absolute border-end border-2 border-light"
                                        style={{
                                            top: '2rem',
                                            left: '1rem',
                                            height: 'calc(100% - 1rem)'
                                        }}
                                        aria-hidden="true"
                                    />
                                )}
                                <div className="d-flex">
                                    <div className="flex-shrink-0">
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center border border-3 border-white"
                                            style={{
                                                width: '32px',
                                                height: '32px',
                                                backgroundColor: activity.color
                                            }}
                                        >
                                            <span className="text-white small fw-medium">
                                                {activity.avatar}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex-fill ms-3 d-flex justify-content-between">
                                        <div>
                                            <p className="small mb-0">
                                                <span className="fw-medium">{activity.user}</span>{' '}
                                                {activity.action}
                                            </p>
                                        </div>
                                        <div className="text-end small text-muted text-nowrap">
                                            {activity.time}
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mt-4">
                    <button className="btn btn-outline-secondary btn-sm w-100">
                        View All Activity
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecentActivity;
import React from 'react';

const RecentActivity = () => {
    const activities = [
        {
            id: 1,
            user: 'John Doe',
            action: 'created a new post',
            time: '2 minutes ago',
            avatar: 'JD',
            color: 'bg-blue-500',
        },
        {
            id: 2,
            user: 'Jane Smith',
            action: 'updated user profile',
            time: '1 hour ago',
            avatar: 'JS',
            color: 'bg-green-500',
        },
        {
            id: 3,
            user: 'Mike Johnson',
            action: 'deleted a comment',
            time: '3 hours ago',
            avatar: 'MJ',
            color: 'bg-red-500',
        },
        {
            id: 4,
            user: 'Sarah Wilson',
            action: 'uploaded new images',
            time: '5 hours ago',
            avatar: 'SW',
            color: 'bg-purple-500',
        },
        {
            id: 5,
            user: 'David Brown',
            action: 'changed settings',
            time: '1 day ago',
            avatar: 'DB',
            color: 'bg-yellow-500',
        },
    ];

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Recent Activity
            </h3>
            <div className="flow-root">
                <ul className="-mb-8">
                    {activities.map((activity, activityIdx) => (
                        <li key={activity.id}>
                            <div className="relative pb-8">
                                {activityIdx !== activities.length - 1 ? (
                                    <span
                                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                                        aria-hidden="true"
                                    />
                                ) : null}
                                <div className="relative flex space-x-3">
                                    <div>
                                        <div
                                            className={`h-8 w-8 rounded-full ${activity.color} flex items-center justify-center ring-8 ring-white`}
                                        >
                                            <span className="text-white text-sm font-medium">
                                                {activity.avatar}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                        <div>
                                            <p className="text-sm text-gray-900">
                                                <span className="font-medium">{activity.user}</span>{' '}
                                                {activity.action}
                                            </p>
                                        </div>
                                        <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                            {activity.time}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mt-6">
                <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                    View All Activity
                </button>
            </div>
        </div>
    );
};

export default RecentActivity;
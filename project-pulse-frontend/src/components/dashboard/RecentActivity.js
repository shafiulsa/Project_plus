'use client';

import { CheckCircle, MessageSquare, AlertTriangle, Calendar, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const RecentActivity = ({ data }) => {
  const { checkIns, feedbacks, risks } = data;

  // Combine all activities and sort by date
  const activities = [
    ...checkIns.map(item => ({
      type: 'checkin',
      title: 'Check-in Submitted',
      description: `Progress update for project`,
      user: item.employee?.name || 'Employee',
      project: item.project?.name || 'Project',
      time: new Date(item.createdAt),
      icon: CheckCircle,
      color: 'text-green-500 bg-green-50',
    })),
    ...feedbacks.map(item => ({
      type: 'feedback',
      title: 'Feedback Received',
      description: `Client feedback submitted`,
      user: item.client?.name || 'Client',
      project: item.project?.name || 'Project',
      time: new Date(item.createdAt),
      icon: MessageSquare,
      color: 'text-blue-500 bg-blue-50',
    })),
    ...risks.map(item => ({
      type: 'risk',
      title: 'Risk Reported',
      description: `${item.severity} risk identified`,
      user: item.createdBy?.name || 'Employee',
      project: item.project?.name || 'Project',
      time: new Date(item.createdAt),
      icon: AlertTriangle,
      color: 'text-red-500 bg-red-50',
    })),
  ]
    .sort((a, b) => b.time - a.time)
    .slice(0, 5); // Get 5 most recent

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        <span className="text-sm text-gray-500">{activities.length} activities</span>
      </div>

      <div className="space-y-4">
        {activities.length > 0 ? (
          activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={index} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className={`p-2 rounded-lg ${activity.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900">{activity.title}</h3>
                    <span className="text-xs text-gray-500">
                      {formatDistanceToNow(activity.time, { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                      <User className="w-3 h-3" />
                      {activity.user}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      {activity.project}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-gray-500">
            No recent activity
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;
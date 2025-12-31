import { CheckCircle, MessageSquare, AlertTriangle, GitBranch, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const ProjectTimeline = ({ activities = [] }) => {
  const getActivityIcon = (type) => {
    const icons = {
      checkin: CheckCircle,
      feedback: MessageSquare,
      risk: AlertTriangle,
      milestone: GitBranch,
      status: Calendar
    };
    
    const Icon = icons[type] || Calendar;
    const colors = {
      checkin: 'text-green-500 bg-green-50',
      feedback: 'text-blue-500 bg-blue-50',
      risk: 'text-red-500 bg-red-50',
      milestone: 'text-purple-500 bg-purple-50',
      status: 'text-yellow-500 bg-yellow-50'
    };
    
    return (
      <div className={`p-2 rounded-full ${colors[type] || 'text-gray-500 bg-gray-50'}`}>
        <Icon className="w-5 h-5" />
      </div>
    );
  };

  const getActivityTitle = (activity) => {
    const titles = {
      checkin: 'Check-in Submitted',
      feedback: 'Feedback Received',
      risk: 'Risk Reported',
      milestone: 'Milestone Reached',
      status: 'Status Updated'
    };
    
    return titles[activity.type] || 'Activity';
  };

  const getActivityDescription = (activity) => {
    const descriptions = {
      checkin: `Progress update by ${activity.user}`,
      feedback: `Client feedback from ${activity.user}`,
      risk: `${activity.severity} risk identified by ${activity.user}`,
      milestone: `Reached milestone: ${activity.milestone}`,
      status: `Status changed to ${activity.status}`
    };
    
    return descriptions[activity.type] || activity.description || '';
  };

  return (
    <div className="relative">
      {activities.length > 0 ? (
        <div className="space-y-6">
          {activities.map((activity, index) => (
            <div key={index} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                {getActivityIcon(activity.type)}
                {index < activities.length - 1 && (
                  <div className="w-0.5 h-full bg-gray-200 mt-2" />
                )}
              </div>
              
              {/* Content */}
              <div className="flex-1 pb-6">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">
                      {getActivityTitle(activity)}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {format(new Date(activity.time), 'MMM d, yyyy')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {getActivityDescription(activity)}
                  </p>
                  {activity.details && (
                    <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{activity.details}</p>
                    </div>
                  )}
                  {activity.project && (
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-primary-100 text-primary-800 rounded">
                        {activity.project}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          No activity timeline available
        </div>
      )}
    </div>
  );
};

export default ProjectTimeline;
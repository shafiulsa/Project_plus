import { Calendar, Users, TrendingUp, AlertCircle, MoreVertical } from 'lucide-react';
import { getHealthScoreColor, getHealthScoreBgColor } from '../../utils/healthScoreLogic';

const ProjectCard = ({ project, compact = false, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      'On Track': 'badge-success',
      'At Risk': 'badge-warning',
      'Critical': 'badge-danger',
      'Completed': 'badge-info'
    };
    
    return (
      <span className={`badge ${badges[status]}`}>
        {status}
      </span>
    );
  };

  const calculateProgress = () => {
    const start = new Date(project.startDate);
    const end = new Date(project.endDate);
    const now = new Date();
    
    if (now < start) return 0;
    if (now > end) return 100;
    
    const total = end - start;
    const elapsed = now - start;
    return Math.round((elapsed / total) * 100);
  };

  const progress = calculateProgress();

  if (compact) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-gray-900 truncate">{project.name}</h3>
          {getStatusBadge(project.status)}
        </div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            {formatDate(project.endDate)}
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getHealthScoreBgColor(project.healthScore)} ${getHealthScoreColor(project.healthScore)}`}>
            {project.healthScore}%
          </div>
        </div>
        <div className="text-xs text-gray-500 mb-2 line-clamp-2">
          {project.description}
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {project.employees?.length || 0} members
          </span>
          <span>
            {progress}% elapsed
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.name}</h3>
          <p className="text-sm text-gray-600 mb-3">{project.description}</p>
          <div className="flex items-center gap-2">
            {getStatusBadge(project.status)}
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getHealthScoreBgColor(project.healthScore)} ${getHealthScoreColor(project.healthScore)}`}>
              Health Score: {project.healthScore}%
            </div>
          </div>
        </div>
        {onDelete && (
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <MoreVertical className="w-5 h-5 text-gray-400" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <div>
            <div className="font-medium">Start</div>
            <div>{formatDate(project.startDate)}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <div>
            <div className="font-medium">End</div>
            <div>{formatDate(project.endDate)}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="w-4 h-4" />
          <div>
            <div className="font-medium">Team</div>
            <div>{project.employees?.length || 0} members</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <TrendingUp className="w-4 h-4" />
          <div>
            <div className="font-medium">Progress</div>
            <div>{progress}% elapsed</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Timeline Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Client Info */}
      {project.client && (
        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-primary-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">Client</div>
              <div className="text-sm text-gray-600">{project.client.name}</div>
            </div>
          </div>
          {project.healthScore < 60 && (
            <div className="flex items-center gap-2 text-red-600">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Needs Attention</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
import { AlertTriangle, Calendar, User, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const RiskCard = ({ risk }) => {
  const getSeverityColor = (severity) => {
    const colors = {
      High: 'bg-red-100 text-red-800 border-red-200',
      Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      Low: 'bg-blue-100 text-blue-800 border-blue-200',
      Critical: 'bg-purple-100 text-purple-800 border-purple-200'
    };
    return colors[severity] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getSeverityIcon = (severity) => {
    const colors = {
      High: 'text-red-500',
      Medium: 'text-yellow-500',
      Low: 'text-blue-500',
      Critical: 'text-purple-500'
    };
    return colors[severity] || 'text-gray-500';
  };

  return (
    <div className={`border rounded-lg p-4 ${getSeverityColor(risk.severity)}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${getSeverityIcon(risk.severity)}`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900">{risk.title}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {risk.createdBy?.name || 'Employee'}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {format(new Date(risk.createdAt), 'MMM d')}
              </span>
            </div>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(risk.severity)}`}>
          {risk.severity}
        </span>
      </div>

      <div className="mb-3">
        <p className="text-sm text-gray-600 line-clamp-2">{risk.mitigationPlan}</p>
      </div>

      {risk.project && (
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <span className="text-sm font-medium text-gray-700">{risk.project.name}</span>
          <span className={`text-xs px-2 py-1 rounded ${
            risk.status === 'Resolved' 
              ? 'bg-green-100 text-green-800'
              : 'bg-orange-100 text-orange-800'
          }`}>
            {risk.status}
          </span>
        </div>
      )}
    </div>
  );
};

export default RiskCard;
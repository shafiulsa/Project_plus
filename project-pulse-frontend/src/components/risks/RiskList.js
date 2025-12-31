import { AlertTriangle, Calendar, User, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const RiskList = ({ risks, onUpdate }) => {
  const getSeverityColor = (severity) => {
    const colors = {
      High: 'bg-red-100 text-red-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      Low: 'bg-blue-100 text-blue-800',
      Critical: 'bg-purple-100 text-purple-800'
    };
    return colors[severity] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    return status === 'Resolved' 
      ? 'bg-green-100 text-green-800'
      : 'bg-orange-100 text-orange-800';
  };

  const handleStatusToggle = async (risk) => {
    const newStatus = risk.status === 'Open' ? 'Resolved' : 'Open';
    if (onUpdate) {
      await onUpdate(risk._id, { status: newStatus });
    }
  };

  if (risks.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="mx-auto h-16 w-16 text-gray-300 mb-4">
          <AlertTriangle className="w-full h-full" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Risks Reported</h3>
        <p className="text-gray-600">Reported risks will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {risks.map((risk) => (
        <div key={risk._id} className="card">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    risk.severity === 'High' ? 'bg-red-50 text-red-500' :
                    risk.severity === 'Medium' ? 'bg-yellow-50 text-yellow-500' :
                    'bg-blue-50 text-blue-500'
                  }`}>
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
                        {format(new Date(risk.createdAt), 'MMM d, yyyy')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(risk.severity)}`}>
                    {risk.severity}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(risk.status)}`}>
                    {risk.status}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Mitigation Plan</h4>
                <p className="text-gray-600">{risk.mitigationPlan}</p>
              </div>

              {risk.updatedAt && risk.status === 'Resolved' && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Resolved on {format(new Date(risk.updatedAt), 'MMM d, yyyy')}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="md:w-64 space-y-4">
              {risk.project && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Project</h4>
                  <p className="font-medium text-gray-900">{risk.project.name}</p>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => handleStatusToggle(risk)}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium ${
                    risk.status === 'Open'
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                  }`}
                >
                  {risk.status === 'Open' ? 'Mark as Resolved' : 'Re-open'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RiskList;
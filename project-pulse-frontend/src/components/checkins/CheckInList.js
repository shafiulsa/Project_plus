import { Calendar, User, TrendingUp, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

const CheckInList = ({ checkIns }) => {
  const getConfidenceColor = (level) => {
    if (level >= 4) return 'text-green-600 bg-green-50';
    if (level >= 3) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (checkIns.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="mx-auto h-16 w-16 text-gray-300 mb-4">
          <Calendar className="w-full h-full" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Check-ins Yet</h3>
        <p className="text-gray-600">Weekly check-ins will appear here once submitted.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {checkIns.map((checkIn) => (
        <div key={checkIn._id} className="card">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Weekly Check-in</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {checkIn.employee?.name || 'Employee'}
                    </span>
                    <span>
                      {format(new Date(checkIn.createdAt), 'MMM d, yyyy')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Progress Summary</h4>
                <p className="text-gray-600">{checkIn.progressSummary}</p>
              </div>

              {checkIn.blockers && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                    Blockers & Challenges
                  </h4>
                  <p className="text-gray-600">{checkIn.blockers}</p>
                </div>
              )}
            </div>

            <div className="md:w-48 space-y-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Confidence</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getConfidenceColor(checkIn.confidenceLevel)}`}>
                    {checkIn.confidenceLevel}/5
                  </span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded ${
                        i < checkIn.confidenceLevel
                          ? 'bg-primary-500'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Completion</span>
                  <span className={`font-bold ${getProgressColor(checkIn.completionPercentage)}`}>
                    {checkIn.completionPercentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full"
                    style={{ width: `${checkIn.completionPercentage}%` }}
                  />
                </div>
              </div>

              {checkIn.project && (
                <div className="text-sm">
                  <span className="text-gray-500">Project:</span>
                  <span className="font-medium text-gray-900 ml-2">
                    {checkIn.project.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CheckInList;
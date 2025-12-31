import { Star, MessageSquare, User, Calendar, Flag } from 'lucide-react';
import { format } from 'date-fns';

const FeedbackList = ({ feedbacks }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  if (feedbacks.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="mx-auto h-16 w-16 text-gray-300 mb-4">
          <MessageSquare className="w-full h-full" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Feedback Yet</h3>
        <p className="text-gray-600">Client feedback will appear here once submitted.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {feedbacks.map((feedback) => (
        <div key={feedback._id} className="card">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <User className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {feedback.client?.name || 'Client'}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {format(new Date(feedback.createdAt), 'MMM d, yyyy')}
                    </div>
                  </div>
                </div>
                {feedback.isIssueFlagged && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 rounded-full">
                    <Flag className="w-4 h-4" />
                    <span className="text-sm font-medium">Issue Flagged</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Satisfaction</span>
                    <div className="flex">
                      {renderStars(feedback.satisfactionRating)}
                    </div>
                    <span className="text-sm font-bold text-gray-900 ml-2">
                      {feedback.satisfactionRating}/5
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    How satisfied is the client with progress?
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-700">Communication</span>
                    <div className="flex">
                      {renderStars(feedback.communicationRating)}
                    </div>
                    <span className="text-sm font-bold text-gray-900 ml-2">
                      {feedback.communicationRating}/5
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    How clear was the communication?
                  </div>
                </div>
              </div>

              {feedback.comments && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Comments</h4>
                  <p className="text-gray-600">{feedback.comments}</p>
                </div>
              )}
            </div>

            {feedback.project && (
              <div className="md:w-48">
                <div className="p-4 bg-primary-50 rounded-lg">
                  <h4 className="text-sm font-medium text-primary-900 mb-2">Project</h4>
                  <p className="font-medium text-primary-700">{feedback.project.name}</p>
                  {feedback.project.status && (
                    <span className="inline-block mt-2 px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 rounded">
                      {feedback.project.status}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;
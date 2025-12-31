import { Star, Calendar, User, Flag } from 'lucide-react';
import { format } from 'date-fns';

const FeedbackCard = ({ feedback }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-3 h-3 ${
          index < rating
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-primary-600" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">{feedback.client?.name}</h4>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              {format(new Date(feedback.createdAt), 'MMM d, yyyy')}
            </div>
          </div>
        </div>
        {feedback.isIssueFlagged && (
          <div className="flex items-center gap-1 text-red-600">
            <Flag className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-gray-600">Satisfaction</span>
            <div className="flex">
              {renderStars(feedback.satisfactionRating)}
            </div>
          </div>
          <div className="text-sm font-medium">{feedback.satisfactionRating}/5</div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-gray-600">Communication</span>
            <div className="flex">
              {renderStars(feedback.communicationRating)}
            </div>
          </div>
          <div className="text-sm font-medium">{feedback.communicationRating}/5</div>
        </div>
      </div>

      {feedback.comments && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-sm text-gray-600 line-clamp-2">{feedback.comments}</p>
        </div>
      )}

      {feedback.project && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs px-2 py-1 bg-primary-100 text-primary-800 rounded">
            {feedback.project.name}
          </span>
        </div>
      )}
    </div>
  );
};

export default FeedbackCard;
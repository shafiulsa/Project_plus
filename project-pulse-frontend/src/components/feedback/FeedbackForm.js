'use client';

import { useState } from 'react';
import { X, Star, AlertTriangle } from 'lucide-react';

const FeedbackForm = ({ projects, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    project: '',
    satisfactionRating: 3,
    communicationRating: 3,
    comments: '',
    isIssueFlagged: false,
  });

  const [hoveredRating, setHoveredRating] = useState({
    satisfaction: 0,
    communication: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRatingChange = (rating, field) => {
    setFormData(prev => ({
      ...prev,
      [field]: rating
    }));
  };

  const renderStarRating = (field) => {
    const currentRating = formData[field];
    const hovered = hoveredRating[field];

    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => handleRatingChange(rating, field)}
            onMouseEnter={() => setHoveredRating(prev => ({ ...prev, [field]: rating }))}
            onMouseLeave={() => setHoveredRating(prev => ({ ...prev, [field]: 0 }))}
            className="p-1"
          >
            <Star
              className={`w-8 h-8 transition-colors ${
                rating <= (hovered || currentRating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const getRatingLabel = (rating) => {
    const labels = {
      1: 'Very Poor',
      2: 'Poor',
      3: 'Average',
      4: 'Good',
      5: 'Excellent'
    };
    return labels[rating] || 'Select rating';
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Submit Feedback</h2>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="project" className="label">
            Project *
          </label>
          <select
            id="project"
            name="project"
            value={formData.project}
            onChange={handleChange}
            required
            className="input"
          >
            <option value="">Select a project</option>
            {projects.map(project => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-6">
          {/* Satisfaction Rating */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="label mb-0">Satisfaction Rating *</label>
              <span className="text-sm font-medium text-gray-900">
                {getRatingLabel(formData.satisfactionRating)}
              </span>
            </div>
            {renderStarRating('satisfactionRating')}
            <p className="text-sm text-gray-500 mt-2">
              How satisfied are you with the project progress this week?
            </p>
          </div>

          {/* Communication Rating */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="label mb-0">Communication Rating *</label>
              <span className="text-sm font-medium text-gray-900">
                {getRatingLabel(formData.communicationRating)}
              </span>
            </div>
            {renderStarRating('communicationRating')}
            <p className="text-sm text-gray-500 mt-2">
              How would you rate the communication from the team this week?
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="comments" className="label">
            Additional Comments
          </label>
          <textarea
            id="comments"
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            rows={4}
            className="input"
            placeholder="Any additional feedback, suggestions, or concerns..."
          />
        </div>

        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <input
            type="checkbox"
            id="isIssueFlagged"
            name="isIssueFlagged"
            checked={formData.isIssueFlagged}
            onChange={handleChange}
            className="h-5 w-5 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
          <label htmlFor="isIssueFlagged" className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <span className="text-sm font-medium text-red-700">
              Flag this as an urgent issue requiring immediate attention
            </span>
          </label>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
          >
            Submit Feedback
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackForm;
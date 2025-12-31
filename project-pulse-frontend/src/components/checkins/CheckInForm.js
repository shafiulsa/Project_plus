'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

const CheckInForm = ({ projects, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    project: '',
    progressSummary: '',
    blockers: '',
    confidenceLevel: 3,
    completionPercentage: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const confidenceLevels = [
    { value: 1, label: 'Very Low', color: 'bg-red-500' },
    { value: 2, label: 'Low', color: 'bg-orange-500' },
    { value: 3, label: 'Medium', color: 'bg-yellow-500' },
    { value: 4, label: 'High', color: 'bg-green-500' },
    { value: 5, label: 'Very High', color: 'bg-emerald-500' },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Weekly Check-in</h2>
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
                {project.name} ({project.status})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="progressSummary" className="label">
            Progress Summary *
          </label>
          <textarea
            id="progressSummary"
            name="progressSummary"
            value={formData.progressSummary}
            onChange={handleChange}
            required
            rows={4}
            className="input"
            placeholder="What was accomplished this week? What are the key achievements?"
          />
        </div>

        <div>
          <label htmlFor="blockers" className="label">
            Blockers or Challenges
          </label>
          <textarea
            id="blockers"
            name="blockers"
            value={formData.blockers}
            onChange={handleChange}
            rows={3}
            className="input"
            placeholder="Any challenges or blockers faced? How are they being addressed?"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="label">Confidence Level</label>
            <div className="space-y-2">
              {confidenceLevels.map(level => (
                <label
                  key={level.value}
                  className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="confidenceLevel"
                    value={level.value}
                    checked={parseInt(formData.confidenceLevel) === level.value}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                  />
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${level.color}`} />
                    <span className="text-sm font-medium text-gray-900">{level.label}</span>
                    <span className="text-xs text-gray-500">({level.value}/5)</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Completion Percentage</label>
            <div className="space-y-4">
              <input
                type="range"
                name="completionPercentage"
                min="0"
                max="100"
                value={formData.completionPercentage}
                onChange={handleChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">0%</span>
                <span className="text-2xl font-bold text-gray-900">
                  {formData.completionPercentage}%
                </span>
                <span className="text-sm text-gray-600">100%</span>
              </div>
            </div>
          </div>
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
            Submit Check-in
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckInForm;
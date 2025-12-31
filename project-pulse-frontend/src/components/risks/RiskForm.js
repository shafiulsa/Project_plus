'use client';

import { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

const RiskForm = ({ projects, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    project: '',
    title: '',
    severity: 'Medium',
    mitigationPlan: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const severities = [
    { value: 'Low', label: 'Low', color: 'bg-blue-500', description: 'Minor impact on project' },
    { value: 'Medium', label: 'Medium', color: 'bg-yellow-500', description: 'Moderate impact on project' },
    { value: 'High', label: 'High', color: 'bg-orange-500', description: 'Significant impact on project' },
    { value: 'Critical', label: 'Critical', color: 'bg-red-500', description: 'Critical impact, requires immediate attention' },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Report Risk</h2>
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

        <div>
          <label htmlFor="title" className="label">
            Risk Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="input"
            placeholder="Briefly describe the risk..."
          />
        </div>

        <div>
          <label className="label">Severity Level *</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {severities.map(severity => (
              <label
                key={severity.value}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                  formData.severity === severity.value
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="severity"
                  value={severity.value}
                  checked={formData.severity === severity.value}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                />
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${severity.color}`} />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{severity.label}</div>
                    <div className="text-xs text-gray-500">{severity.description}</div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="mitigationPlan" className="label">
            Mitigation Plan *
          </label>
          <textarea
            id="mitigationPlan"
            name="mitigationPlan"
            value={formData.mitigationPlan}
            onChange={handleChange}
            required
            rows={4}
            className="input"
            placeholder="Describe the plan to mitigate this risk..."
          />
          <p className="text-sm text-gray-500 mt-2">
            Include steps being taken, who is responsible, and expected timeline.
          </p>
        </div>

        <div className="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-yellow-500" />
          <div>
            <h4 className="text-sm font-medium text-yellow-800">Risk Reporting Guidelines</h4>
            <p className="text-sm text-yellow-600 mt-1">
              Report risks as soon as they are identified. Include specific details about impact and proposed solutions.
            </p>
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
            Report Risk
          </button>
        </div>
      </form>
    </div>
  );
};

export default RiskForm;
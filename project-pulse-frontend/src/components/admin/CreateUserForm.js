'use client';

import { useState } from 'react';
import { User, Mail, Lock, Shield, Users } from 'lucide-react';

const CreateUserForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'employee',
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const roleOptions = [
    { value: 'admin', label: 'Admin', icon: Shield, description: 'Full system access' },
    { value: 'employee', label: 'Employee', icon: Users, description: 'Project team member' },
    { value: 'client', label: 'Client', icon: User, description: 'Project client' },
  ];

  const generatePassword = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData(prev => ({ ...prev, password }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="label">
          Full Name *
        </label>
        <div className="mt-1 relative rounded-md shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            className="input pl-10"
            placeholder="Enter full name"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="label">
          Email Address *
        </label>
        <div className="mt-1 relative rounded-md shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-400" />
          </div>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="input pl-10"
            placeholder="Enter email address"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="label">
          Password *
        </label>
        <div className="flex gap-2">
          <div className="flex-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="password"
              name="password"
              type="text"
              required
              value={formData.password}
              onChange={handleChange}
              className="input pl-10"
              placeholder="Generate or enter password"
            />
          </div>
          <button
            type="button"
            onClick={generatePassword}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
          >
            Generate
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Password will be emailed to the user
        </p>
      </div>

      <div>
        <label className="label">Role *</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {roleOptions.map((role) => {
            const Icon = role.icon;
            return (
              <label
                key={role.value}
                className={`flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.role === role.value
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={role.value}
                  checked={formData.role === role.value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <Icon className={`w-8 h-8 mb-2 ${
                  formData.role === role.value ? 'text-primary-600' : 'text-gray-400'
                }`} />
                <div className="text-sm font-medium text-gray-900">{role.label}</div>
                <div className="text-xs text-gray-500 text-center mt-1">{role.description}</div>
              </label>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="isActive"
          name="isActive"
          checked={formData.isActive}
          onChange={handleChange}
          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
        />
        <label htmlFor="isActive" className="text-sm text-gray-700">
          Account is active (user can login immediately)
        </label>
      </div>

      <div className="flex justify-end gap-4 pt-6 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Create User
        </button>
      </div>
    </form>
  );
};

export default CreateUserForm;
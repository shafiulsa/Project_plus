'use client';

import { useState, useEffect } from 'react';
// import ProtectedRoute from '@/components/common/ProtectedRoute';
// import Layout from '@/components/common/Layout';
// import ProjectList from '@/components/projects/ProjectList';
// import ProjectForm from '@/components/projects/ProjectForm';
// import { projectAPI, userAPI } from '@/lib/api';
// import { Plus, Filter, Search } from 'lucide-react';
// import LoadingSpinner from '@/components/common/LoadingSpinner';
import ProtectedRoute from '../../../components/common/ProtectedRoute';
import Layout from '../../../components/common/Layout';
import ProjectList from '../../../components/projects/ProjectList';
import ProjectForm from '../../../components/projects/ProjectForm';
import { projectAPI, userAPI } from '../../../lib/api';
import { Plus, Filter, Search } from 'lucide-react';
import LoadingSpinner from '../../../components/common/LoadingSpinner';   

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projectsRes, usersRes] = await Promise.all([
        projectAPI.getProjects(),
        userAPI.getUsers(),
      ]);
      setProjects(projectsRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (projectData) => {
    try {
      const response = await projectAPI.createProject(projectData);
      setProjects([...projects, response.data]);
      setShowForm(false);
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    
    try {
      await projectAPI.deleteProject(id);
      setProjects(projects.filter(p => p._id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['admin']}>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <Layout>
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
              <p className="text-gray-600">Manage and monitor all projects</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Project
            </button>
          </div>

          {/* Filters */}
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="label">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search projects..."
                    className="input pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="label">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input"
                >
                  <option value="all">All Status</option>
                  <option value="On Track">On Track</option>
                  <option value="At Risk">At Risk</option>
                  <option value="Critical">Critical</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="label">Health Score</label>
                <select className="input">
                  <option value="all">All Scores</option>
                  <option value="high">80+ (On Track)</option>
                  <option value="medium">60-79 (At Risk)</option>
                  <option value="low">Below 60 (Critical)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Project Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <ProjectForm
                  users={users}
                  onSubmit={handleCreateProject}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            </div>
          )}

          {/* Projects List */}
          <ProjectList
            projects={filteredProjects}
            onDelete={handleDeleteProject}
          />
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
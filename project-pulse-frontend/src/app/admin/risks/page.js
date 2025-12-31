'use client';

import { useState, useEffect } from 'react';
// import ProtectedRoute from '@/components/common/ProtectedRoute';
// import Layout from '@/components/common/Layout';
// import RiskList from '@/components/risks/RiskList';
// import { riskAPI, projectAPI } from '@/lib/api';
// import { Filter, Search } from 'lucide-react';
// import LoadingSpinner from '@/components/common/LoadingSpinner';

import ProtectedRoute from '../../../components/common/ProtectedRoute';
import Layout from '../../../components/common/Layout';
import RiskList from '../../../components/risks/RiskList';
import { riskAPI, projectAPI } from '../../../lib/api';
import { Filter, Search } from 'lucide-react';
import LoadingSpinner from '../../../components/common/LoadingSpinner';   

export default function RisksPage() {
  const [risks, setRisks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    severity: 'all',
    status: 'all',
    project: 'all',
  });

  useEffect(() => {
    fetchRisks();
  }, []);

  const fetchRisks = async () => {
    try {
      const response = await riskAPI.getRisks();
      setRisks(response.data);
    } catch (error) {
      console.error('Error fetching risks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRisk = async (id, data) => {
    try {
      const response = await riskAPI.updateRisk(id, data);
      setRisks(risks.map(risk => 
        risk._id === id ? response.data : risk
      ));
    } catch (error) {
      console.error('Error updating risk:', error);
    }
  };

  const filteredRisks = risks.filter(risk => {
    const matchesSearch = risk.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         risk.mitigationPlan.toLowerCase().includes(filters.search.toLowerCase());
    const matchesSeverity = filters.severity === 'all' || risk.severity === filters.severity;
    const matchesStatus = filters.status === 'all' || risk.status === filters.status;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const stats = {
    total: risks.length,
    open: risks.filter(r => r.status === 'Open').length,
    high: risks.filter(r => r.severity === 'High' && r.status === 'Open').length,
    resolved: risks.filter(r => r.status === 'Resolved').length,
  };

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
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Risk Management</h1>
            <p className="text-gray-600">Monitor and manage project risks</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="card">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-sm text-gray-600">Total Risks</div>
              </div>
            </div>
            <div className="card">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{stats.high}</div>
                <div className="text-sm text-gray-600">High Risks</div>
              </div>
            </div>
            <div className="card">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{stats.open}</div>
                <div className="text-sm text-gray-600">Open Risks</div>
              </div>
            </div>
            <div className="card">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
                <div className="text-sm text-gray-600">Resolved</div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="label">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={filters.search}
                    onChange={(e) => setFilters({...filters, search: e.target.value})}
                    placeholder="Search risks..."
                    className="input pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="label">Severity</label>
                <select
                  value={filters.severity}
                  onChange={(e) => setFilters({...filters, severity: e.target.value})}
                  className="input"
                >
                  <option value="all">All Severities</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className="label">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                  className="input"
                >
                  <option value="all">All Status</option>
                  <option value="Open">Open</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div>
                <label className="label">Project</label>
                <select
                  value={filters.project}
                  onChange={(e) => setFilters({...filters, project: e.target.value})}
                  className="input"
                >
                  <option value="all">All Projects</option>
                  {[...new Set(risks.map(r => r.project?.name))].filter(Boolean).map(name => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Risks List */}
          <RiskList risks={filteredRisks} onUpdate={handleUpdateRisk} />
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
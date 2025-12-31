'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '../../../components/common/ProtectedRoute';
import CheckInForm from '../../../components/checkins/CheckInForm';
import CheckInList from '../../../components/checkins/CheckInList';
import { checkInAPI, projectAPI } from '../../../lib/api';
import { Plus, Calendar } from 'lucide-react';
import LoadingSpinner from '../../../components/common/LoadingSpinner'; 
// import ProtectedRoute from '@/components/common/ProtectedRoute';
// import Layout from '@/components/common/Layout';
// import CheckInForm from '@/components/checkins/CheckInForm';
// import CheckInList from '@/components/checkins/CheckInList';
// import { checkInAPI, projectAPI } from '@/lib/api';
// import { Plus, Calendar } from 'lucide-react';
// import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function CheckInsPage() {
  const [checkIns, setCheckIns] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [checkInsRes, projectsRes] = await Promise.all([
        checkInAPI.getCheckIns(),
        projectAPI.getProjects(),
      ]);
      setCheckIns(checkInsRes.data);
      setProjects(projectsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCheckIn = async (checkInData) => {
    try {
      const response = await checkInAPI.createCheckIn(checkInData);
      setCheckIns([response.data, ...checkIns]);
      setShowForm(false);
    } catch (error) {
      console.error('Error creating check-in:', error);
    }
  };

  const weeklyCheckIns = checkIns.filter(checkIn => {
    const checkInDate = new Date(checkIn.createdAt);
    const selected = new Date(selectedDate);
    const weekStart = new Date(selected);
    weekStart.setDate(selected.getDate() - selected.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    return checkInDate >= weekStart && checkInDate <= weekEnd;
  });

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['employee']}>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['employee']}>
     
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Weekly Check-ins</h1>
              <p className="text-gray-600">Submit progress updates for your projects</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Check-in
            </button>
          </div>

          {/* Date Selector */}
          <div className="card">
            <div className="flex items-center gap-4">
              <Calendar className="w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input max-w-xs"
              />
              <span className="text-sm text-gray-600">
                Viewing check-ins for week of {new Date(selectedDate).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Check-in Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <CheckInForm
                  projects={projects}
                  onSubmit={handleCreateCheckIn}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            </div>
          )}

          {/* Check-ins List */}
          <CheckInList checkIns={weeklyCheckIns} />
        </div>
    </ProtectedRoute>
  );
}
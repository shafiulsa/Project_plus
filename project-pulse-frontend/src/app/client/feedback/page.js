'use client';

import { useState, useEffect } from 'react';
// import ProtectedRoute from '@/components/common/ProtectedRoute';
import ProtectedRoute from '../../../components/common/ProtectedRoute';
import FeedbackForm from '../../../components/feedback/FeedbackForm';
import FeedbackList from '../../../components/feedback/FeedbackList';
import { feedbackAPI, projectAPI } from '../../../lib/api';
import { MessageSquare, Star } from 'lucide-react';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
// import ProtectedRoute from '@/components/common/ProtectedRoute';
// import Layout from '@/components/common/Layout';
// import FeedbackForm from '@/components/feedback/FeedbackForm';
// import Layout from '@/components/common/Layout';
// import FeedbackForm from '@/components/feedback/FeedbackForm';
// import FeedbackList from '@/components/feedback/FeedbackList';
// import { feedbackAPI, projectAPI } from '@/lib/api';
// import { MessageSquare, Star } from 'lucide-react';
// import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [stats, setStats] = useState({
    averageSatisfaction: 0,
    averageCommunication: 0,
    totalFeedbacks: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [feedbacksRes, projectsRes] = await Promise.all([
        feedbackAPI.getFeedbacks(),
        projectAPI.getProjects(),
      ]);
      setFeedbacks(feedbacksRes.data);
      setProjects(projectsRes.data);

      // Calculate stats
      if (feedbacksRes.data.length > 0) {
        const avgSatisfaction = feedbacksRes.data.reduce((acc, f) => acc + f.satisfactionRating, 0) / feedbacksRes.data.length;
        const avgCommunication = feedbacksRes.data.reduce((acc, f) => acc + f.communicationRating, 0) / feedbacksRes.data.length;
        
        setStats({
          averageSatisfaction: Math.round(avgSatisfaction * 10) / 10,
          averageCommunication: Math.round(avgCommunication * 10) / 10,
          totalFeedbacks: feedbacksRes.data.length,
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFeedback = async (feedbackData) => {
    try {
      const response = await feedbackAPI.createFeedback(feedbackData);
      setFeedbacks([response.data, ...feedbacks]);
      setShowForm(false);
    } catch (error) {
      console.error('Error creating feedback:', error);
    }
  };

  const assignedProjects = projects.filter(project => {
    // In real app, filter by logged in client
    return project.client?.email === 'client@projectpulse.com';
  });

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['client']}>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['client']}>
      
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Client Feedback</h1>
              <p className="text-gray-600">Share your feedback on project progress</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              Submit Feedback
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Average Satisfaction</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-2xl font-bold text-gray-900">{stats.averageSatisfaction}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(stats.averageSatisfaction)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <Star className="w-6 h-6 text-yellow-500" />
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Average Communication</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-2xl font-bold text-gray-900">{stats.averageCommunication}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(stats.averageCommunication)
                              ? 'text-blue-400 fill-blue-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Feedbacks</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stats.totalFeedbacks}</p>
                  <p className="text-sm text-green-600">+12 this month</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <FeedbackForm
                  projects={assignedProjects}
                  onSubmit={handleCreateFeedback}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            </div>
          )}

          {/* Feedback List */}
          <FeedbackList feedbacks={feedbacks} />
        </div>
    </ProtectedRoute>
  );
}
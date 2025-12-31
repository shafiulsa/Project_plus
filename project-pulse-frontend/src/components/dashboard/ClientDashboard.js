// 'use client';

// import { useState, useEffect } from 'react';
// import ProtectedRoute from '@/components/common/ProtectedRoute';
// import Layout from '@/components/common/Layout';
// import ClientDashboard from '@/components/dashboard/ClientDashboard';
// import { projectAPI, feedbackAPI } from '@/lib/api';
// import { useAuth } from '@/contexts/AuthContext';
// import LoadingSpinner from '@/components/common/LoadingSpinner';

// export default function ClientDashboardPage() {
//   const [loading, setLoading] = useState(true);
//   const [dashboardData, setDashboardData] = useState({
//     projects: [],
//     feedbacks: [],
//     stats: {},
//   });
//   const { user } = useAuth();

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const [projects, feedbacks] = await Promise.all([
//         projectAPI.getProjects(),
//         feedbackAPI.getFeedbacks(),
//       ]);

//       // Filter data for current client
//       const clientProjects = projects.data.filter(project => 
//         project.client?._id === user?._id
//       );

//       const clientFeedbacks = feedbacks.data.filter(feedback => 
//         feedback.client?._id === user?._id
//       );

//       // Calculate stats
//       const stats = {
//         totalProjects: clientProjects.length,
//         activeProjects: clientProjects.filter(p => p.status !== 'Completed').length,
//         averageHealthScore: clientProjects.length > 0
//           ? Math.round(clientProjects.reduce((acc, p) => acc + p.healthScore, 0) / clientProjects.length)
//           : 0,
//         pendingFeedback: clientProjects.filter(project => {
//           const hasRecentFeedback = clientFeedbacks.some(f => 
//             f.project?._id === project._id && 
//             new Date(f.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
//           );
//           return !hasRecentFeedback && project.status !== 'Completed';
//         }).length,
//       };

//       setDashboardData({
//         projects: clientProjects,
//         feedbacks: clientFeedbacks,
//         stats,
//       });
//     } catch (error) {
//       console.error('Error fetching dashboard data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <ProtectedRoute allowedRoles={['client']}>
//         <div className="min-h-screen flex items-center justify-center">
//           <LoadingSpinner />
//         </div>
//       </ProtectedRoute>
//     );
//   }

//   return (
//     <ProtectedRoute allowedRoles={['client']}>
//       <Layout>
//         <ClientDashboard data={dashboardData} />
//       </Layout>
//     </ProtectedRoute>
//   );
// }


'use client';

import { FolderKanban, MessageSquare, TrendingUp, Clock, AlertCircle, Users } from 'lucide-react';
// import ProjectCard from '@/components/projects/ProjectCard';
// import FeedbackCard from '@/components/feedback/FeedbackCard';
// import HealthIndicator from '@/components/projects/HealthIndicator';
import ProjectCard from '../../components/projects/ProjectCard';
import FeedbackCard from '../../components/feedback/FeedbackCard';
import HealthIndicator from '../../components/projects/HealthIndicator';
const ClientDashboard = ({ data }) => {
  const { projects, feedbacks, stats } = data;

  const statsCards = [
    {
      title: 'Active Projects',
      value: stats.activeProjects,
      icon: FolderKanban,
      color: 'bg-blue-500',
    },
    {
      title: 'Pending Feedback',
      value: stats.pendingFeedback,
      icon: MessageSquare,
      color: 'bg-yellow-500',
      highlight: stats.pendingFeedback > 0,
    },
    {
      title: 'Avg. Health Score',
      value: `${stats.averageHealthScore}%`,
      icon: TrendingUp,
      color: stats.averageHealthScore >= 80 ? 'bg-green-500' : 
             stats.averageHealthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500',
    },
    {
      title: 'Total Feedback',
      value: feedbacks.length,
      icon: Users,
      color: 'bg-purple-500',
    },
  ];

  const recentFeedbacks = feedbacks.slice(0, 3);
  const activeProjects = projects.filter(p => p.status !== 'Completed');
  const criticalProjects = activeProjects.filter(p => p.healthScore < 60);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Client Dashboard</h1>
        <p className="text-gray-600">Monitor your projects and provide feedback</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className={`card ${stat.highlight ? 'border-yellow-300 bg-yellow-50' : ''}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  {stat.highlight && (
                    <p className="text-sm text-yellow-600 mt-1">Action needed</p>
                  )}
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Overall Health Score */}
      {projects.length > 0 && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Overall Project Health</h2>
          <HealthIndicator score={stats.averageHealthScore} size="large" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Active Projects</h2>
              <p className="text-sm text-gray-600">Projects currently in progress</p>
            </div>
            <a href="/client/projects" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all →
            </a>
          </div>
          {activeProjects.length > 0 ? (
            <div className="space-y-4">
              {activeProjects.slice(0, 3).map(project => (
                <ProjectCard key={project._id} project={project} compact />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No active projects
            </div>
          )}
        </div>

        {/* Recent Feedback */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent Feedback</h2>
              <p className="text-sm text-gray-600">Your recent feedback submissions</p>
            </div>
            <a href="/client/feedback" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all →
            </a>
          </div>
          {recentFeedbacks.length > 0 ? (
            <div className="space-y-3">
              {recentFeedbacks.map(feedback => (
                <FeedbackCard key={feedback._id} feedback={feedback} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No recent feedback
            </div>
          )}
        </div>
      </div>

      {/* Critical Projects Alert */}
      {criticalProjects.length > 0 && (
        <div className="card border-red-300 bg-red-50">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-red-800">Critical Projects Alert</h3>
              <p className="text-red-600 mb-4">
                {criticalProjects.length} of your projects have health scores below 60% and require immediate attention.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {criticalProjects.slice(0, 2).map(project => (
                  <div key={project._id} className="bg-white p-4 rounded-lg border border-red-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{project.name}</h4>
                      <span className="text-sm font-bold text-red-600">{project.healthScore}%</span>
                    </div>
                    <p className="text-sm text-gray-600">Status: {project.status}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Deadlines */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Upcoming Deadlines</h2>
        <div className="space-y-4">
          {projects
            .filter(project => {
              const deadline = new Date(project.endDate);
              const now = new Date();
              const daysUntilDeadline = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
              return daysUntilDeadline <= 30 && daysUntilDeadline > 0;
            })
            .sort((a, b) => new Date(a.endDate) - new Date(b.endDate))
            .slice(0, 5)
            .map(project => {
              const deadline = new Date(project.endDate);
              const now = new Date();
              const daysUntilDeadline = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
              
              return (
                <div key={project._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{project.name}</p>
                    <p className="text-sm text-gray-600">
                      Due {deadline.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`text-sm font-medium ${
                      daysUntilDeadline <= 7 ? 'text-red-600' : 
                      daysUntilDeadline <= 14 ? 'text-yellow-600' : 'text-gray-600'
                    }`}>
                      {daysUntilDeadline} days left
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">Health</div>
                      <div className={`text-sm font-medium ${
                        project.healthScore >= 80 ? 'text-green-600' :
                        project.healthScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {project.healthScore}%
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
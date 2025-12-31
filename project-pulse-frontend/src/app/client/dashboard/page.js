'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

import ClientDashboard from '../../../components/dashboard/ClientDashboard';
import { projectAPI, feedbackAPI } from '../../../lib/api';
import { useAuth } from '../../../contexts/AuthContext';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import Layout from '../../../components/common/Layout';
export default function ClientDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    projects: [],
    feedbacks: [],
    stats: {},
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [projects, feedbacks] = await Promise.all([
        projectAPI.getProjects(),
        feedbackAPI.getFeedbacks(),
      ]);

      // Filter data for current client
      const clientProjects = projects.data.filter(project => 
        project.client?._id === user?._id
      );

      const clientFeedbacks = feedbacks.data.filter(feedback => 
        feedback.client?._id === user?._id
      );

      // Calculate stats
      const stats = {
        totalProjects: clientProjects.length,
        activeProjects: clientProjects.filter(p => p.status !== 'Completed').length,
        averageHealthScore: clientProjects.length > 0
          ? Math.round(clientProjects.reduce((acc, p) => acc + p.healthScore, 0) / clientProjects.length)
          : 0,
        pendingFeedback: clientProjects.filter(project => {
          const hasRecentFeedback = clientFeedbacks.some(f => 
            f.project?._id === project._id && 
            new Date(f.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          );
          return !hasRecentFeedback && project.status !== 'Completed';
        }).length,
      };

      setDashboardData({
        projects: clientProjects,
        feedbacks: clientFeedbacks,
        stats,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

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
      <Layout>
        <ClientDashboard data={dashboardData} />
      </Layout>
    </ProtectedRoute>
  );
}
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
  
//         <ClientDashboard data={dashboardData} />
     
//     </ProtectedRoute>
//   );
// }
'use client';

import { useState, useEffect } from 'react';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import ProtectedRoute from '../../../components/common/ProtectedRoute';
// import { Layout } from 'lucide-react';
import AdminDashboard from '../../../components/dashboard/AdminDashboard';
import { projectAPI, checkInAPI, feedbackAPI, riskAPI } from '../../../lib/api';
import Layout from '../../../components/common/Layout';
// export default function AdminDashboardPage() {
//   const [loading, setLoading] = useState(true);
//   const [dashboardData, setDashboardData] = useState({
//     projects: [],
//     checkIns: [],
//     feedbacks: [],
//     risks: [],
//     stats: {},
//   });

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const [projects, checkIns, feedbacks, risks] = await Promise.all([
//         projectAPI.getProjects(),
//         checkInAPI.getCheckIns(),
//         feedbackAPI.getFeedbacks(),
//         riskAPI.getRisks(),
//       ]);

//       // Calculate stats
//       const stats = {
//         totalProjects: projects.data.length,
//         activeProjects: projects.data.filter(p => p.status !== 'Completed').length,
//         totalRisks: risks.data.length,
//         highRisks: risks.data.filter(r => r.severity === 'High').length,
//         pendingCheckIns: checkIns.data.filter(c => !c.submitted).length,
//         criticalProjects: projects.data.filter(p => p.healthScore < 60).length,
//       };

//       setDashboardData({
//         projects: projects.data,
//         checkIns: checkIns.data,
//         feedbacks: feedbacks.data,
//         risks: risks.data,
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
//       <ProtectedRoute allowedRoles={['admin']}>
//         <div className="min-h-screen flex items-center justify-center">
//           <LoadingSpinner />
//         </div>
//       </ProtectedRoute>
//     );
//   }

//   return (
//     <ProtectedRoute allowedRoles={['admin']}>
     
//         <AdminDashboard data={dashboardData} />
//       </Layout>
//     </ProtectedRoute>
//   );
// }




// import { useState, useEffect } from 'react';
// import ProtectedRoute from '@/components/common/ProtectedRoute';
// import Layout from '@/components/common/Layout';
// import AdminDashboard from '@/components/dashboard/AdminDashboard';
// import { projectAPI, checkInAPI, feedbackAPI, riskAPI } from '@/lib/api';
// import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    projects: [],
    checkIns: [],
    feedbacks: [],
    risks: [],
    stats: {},
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const [projects, checkIns, feedbacks, risks] = await Promise.all([
        projectAPI.getProjects(),
        checkInAPI.getCheckIns(),
        feedbackAPI.getFeedbacks(),
        riskAPI.getRisks(),
      ]);

      // Calculate stats
      const stats = {
        totalProjects: projects.data.length,
        activeProjects: projects.data.filter(p => p.status !== 'Completed').length,
        totalRisks: risks.data.length,
        highRisks: risks.data.filter(r => r.severity === 'High').length,
        pendingCheckIns: checkIns.data.filter(c => !c.submitted).length,
        criticalProjects: projects.data.filter(p => p.healthScore < 60).length,
      };

      setDashboardData({
        projects: projects.data,
        checkIns: checkIns.data,
        feedbacks: feedbacks.data,
        risks: risks.data,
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
        <AdminDashboard data={dashboardData} />
      </Layout>
    </ProtectedRoute>
  );
}
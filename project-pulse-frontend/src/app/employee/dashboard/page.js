'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from './../../../components/common/ProtectedRoute';
// import Layout from '../../components/common/Layout';
import EmployeeDashboard from '../../../components/dashboard/EmployeeDashboard';
import { projectAPI, checkInAPI, riskAPI } from '../../../lib/api';
import { useAuth } from '../../../contexts/AuthContext';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import Layout from '../../../components/common/Layout';


export default function EmployeeDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    projects: [],
    checkIns: [],
    risks: [],
    stats: {},
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [projects, checkIns, risks] = await Promise.all([
        projectAPI.getProjects(),
        checkInAPI.getCheckIns(),
        riskAPI.getRisks(),
      ]);

      // Filter data for current employee
      const employeeProjects = projects.data.filter(project => 
        project.employees?.some(emp => emp._id === user?._id)
      );

      const employeeCheckIns = checkIns.data.filter(checkIn => 
        checkIn.employee?._id === user?._id
      );

      const employeeRisks = risks.data.filter(risk => 
        risk.createdBy?._id === user?._id
      );

      // Calculate stats
      const stats = {
        totalProjects: employeeProjects.length,
        pendingCheckIns: employeeProjects.length - employeeCheckIns.filter(
          c => new Date(c.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        ).length,
        openRisks: employeeRisks.filter(r => r.status === 'Open').length,
        highRisks: employeeRisks.filter(r => r.severity === 'High' && r.status === 'Open').length,
        averageHealthScore: employeeProjects.length > 0
          ? Math.round(employeeProjects.reduce((acc, p) => acc + p.healthScore, 0) / employeeProjects.length)
          : 0,
      };

      setDashboardData({
        projects: employeeProjects,
        checkIns: employeeCheckIns,
        risks: employeeRisks,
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
      <ProtectedRoute allowedRoles={['employee']}>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['employee']}>
      <Layout>
        <EmployeeDashboard data={dashboardData} />
      </Layout>
    </ProtectedRoute>
  );
}
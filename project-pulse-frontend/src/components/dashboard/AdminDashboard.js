'use client';

import { BarChart3, FolderKanban, AlertTriangle, Users, TrendingUp, Clock } from 'lucide-react';
// import ProjectCard from './ProjectCard';
import ProjectCard from '../projects/ProjectCard';
import HealthScoreCard from './HealthScoreCard';
import ProjectStats from './ProjectStats';
import RecentActivity from './RecentActivity';

const AdminDashboard = ({ data }) => {
  const { projects, stats } = data;

  const statsCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      icon: FolderKanban,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: 'Active Projects',
      value: stats.activeProjects,
      icon: TrendingUp,
      color: 'bg-green-500',
      change: '+5%',
    },
    {
      title: 'High Risks',
      value: stats.highRisks,
      icon: AlertTriangle,
      color: 'bg-red-500',
      change: '-3%',
    },
    {
      title: 'Critical Projects',
      value: stats.criticalProjects,
      icon: AlertTriangle,
      color: 'bg-orange-500',
      change: '+2%',
    },
    {
      title: 'Pending Check-ins',
      value: stats.pendingCheckIns,
      icon: Clock,
      color: 'bg-yellow-500',
      change: '+8%',
    },
    {
      title: 'Team Members',
      value: '24',
      icon: Users,
      color: 'bg-purple-500',
      change: '+4',
    },
  ];

  const criticalProjects = projects.filter(p => p.healthScore < 60);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Monitor project health, risks, and team performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from last week
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Health Score Overview */}
      <HealthScoreCard projects={projects} />

      {/* Critical Projects */}
      {criticalProjects.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Critical Projects</h2>
              <p className="text-sm text-gray-600">Projects requiring immediate attention</p>
            </div>
            <span className="badge badge-danger">{criticalProjects.length} critical</span>
          </div>
          <div className="space-y-4">
            {criticalProjects.slice(0, 3).map((project) => (
              <ProjectCard key={project._id} project={project} compact />
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity and Project Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity data={data} />
        <ProjectStats data={data} />
      </div>
    </div>
  );
};

export default AdminDashboard;
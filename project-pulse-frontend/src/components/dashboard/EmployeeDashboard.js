'use client';

// import { FolderKanban, CheckCircle, AlertTriangle, TrendingUp, Clock, Users } from 'lucide-react';
// import ProjectCard from '@/components/projects/ProjectCard';
import { FolderKanban, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import ProjectCard from '../projects/ProjectCard';    
import CheckInList from '../checkins/CheckInList';
import RiskCard from '../risks/RiskCard';

const EmployeeDashboard = ({ data }) => {
  const { projects, checkIns, risks, stats } = data;

  const statsCards = [
    {
      title: 'Assigned Projects',
      value: stats.totalProjects,
      icon: FolderKanban,
      color: 'bg-blue-500',
    },
    {
      title: 'Pending Check-ins',
      value: stats.pendingCheckIns,
      icon: Clock,
      color: 'bg-yellow-500',
      highlight: stats.pendingCheckIns > 0,
    },
    {
      title: 'Open Risks',
      value: stats.openRisks,
      icon: AlertTriangle,
      color: 'bg-red-500',
    },
    {
      title: 'Health Score',
      value: `${stats.averageHealthScore}%`,
      icon: TrendingUp,
      color: 'bg-green-500',
      showStatus: true,
    },
  ];

  const recentCheckIns = checkIns.slice(0, 3);
  const recentRisks = risks.slice(0, 3);
  const criticalProjects = projects.filter(p => p.healthScore < 60);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Employee Dashboard</h1>
        <p className="text-gray-600">Track your projects, submit check-ins, and manage risks</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          const statusColor = stat.value >= 80 ? 'text-green-600' : 
                            stat.value >= 60 ? 'text-yellow-600' : 'text-red-600';
          
          return (
            <div key={stat.title} className={`card ${stat.highlight ? 'border-yellow-300 bg-yellow-50' : ''}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className={`text-2xl font-bold mt-2 ${stat.showStatus ? statusColor : 'text-gray-900'}`}>
                    {stat.value}
                  </p>
                  {stat.highlight && stat.value > 0 && (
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Check-ins */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent Check-ins</h2>
              <p className="text-sm text-gray-600">Your recent progress updates</p>
            </div>
            <a href="/employee/checkins" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all →
            </a>
          </div>
          {recentCheckIns.length > 0 ? (
            <div className="space-y-4">
              {recentCheckIns.map(checkIn => (
                <div key={checkIn._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {checkIn.project?.name || 'Project'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(checkIn.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        Confidence: {checkIn.confidenceLevel}/5
                      </div>
                      <div className="text-xs text-gray-500">
                        Progress: {checkIn.completionPercentage}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No recent check-ins
            </div>
          )}
        </div>

        {/* Recent Risks */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent Risks</h2>
              <p className="text-sm text-gray-600">Risks  reported</p>
            </div>
            <a href="/employee/risks" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all →
            </a>
          </div>
          {recentRisks.length > 0 ? (
            <div className="space-y-3">
              {recentRisks.map(risk => (
                <RiskCard key={risk._id} risk={risk} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No recent risks
            </div>
          )}
        </div>
      </div>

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {criticalProjects.map(project => (
              <ProjectCard key={project._id} project={project} compact />
            ))}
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
              return daysUntilDeadline <= 14 && daysUntilDeadline > 0;
            })
            .sort((a, b) => new Date(a.endDate) - new Date(b.endDate))
            .slice(0, 3)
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
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      daysUntilDeadline <= 3 ? 'text-red-600' : 
                      daysUntilDeadline <= 7 ? 'text-yellow-600' : 'text-gray-600'
                    }`}>
                      {daysUntilDeadline} days left
                    </div>
                    <div className="text-xs text-gray-500">
                      Health: {project.healthScore}%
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

export default EmployeeDashboard;
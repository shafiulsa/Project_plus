'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const ProjectStats = ({ data }) => {
  const { projects } = data;

  // Prepare data for chart
  const statusCounts = projects.reduce((acc, project) => {
    acc[project.status] = (acc[project.status] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(statusCounts).map(([status, count]) => ({
    status,
    count,
  }));

  const getStatusColor = (status) => {
    const colors = {
      'On Track': '#10b981',
      'At Risk': '#f59e0b',
      'Critical': '#ef4444',
      'Completed': '#3b82f6'
    };
    return colors[status] || '#6b7280';
  };

  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const completionRate = totalProjects > 0 ? (completedProjects / totalProjects * 100).toFixed(1) : 0;

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Project Statistics</h2>
      
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-gray-900">{totalProjects}</div>
          <div className="text-sm text-gray-600">Total Projects</div>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{completionRate}%</div>
          <div className="text-sm text-gray-600">Completion Rate</div>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="status" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip 
              formatter={(value) => [value, 'Projects']}
              labelFormatter={(label) => `Status: ${label}`}
              contentStyle={{ 
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem'
              }}
            />
            <Bar 
              dataKey="count" 
              radius={[4, 4, 0, 0]}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getStatusColor(entry.status)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {chartData.map((item) => (
          <div key={item.status} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: getStatusColor(item.status) }}
              />
              <span className="text-sm font-medium text-gray-700">{item.status}</span>
            </div>
            <span className="text-sm font-bold text-gray-900">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectStats;
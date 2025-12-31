'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const HealthScoreCard = ({ projects }) => {
  const healthData = [
    { name: 'On Track (80-100)', value: projects.filter(p => p.healthScore >= 80).length, color: '#10b981' },
    { name: 'At Risk (60-79)', value: projects.filter(p => p.healthScore >= 60 && p.healthScore < 80).length, color: '#f59e0b' },
    { name: 'Critical (<60)', value: projects.filter(p => p.healthScore < 60).length, color: '#ef4444' },
  ];

  const avgHealthScore = projects.length > 0 
    ? Math.round(projects.reduce((acc, p) => acc + p.healthScore, 0) / projects.length)
    : 0;

  const getHealthStatus = (score) => {
    if (score >= 80) return { text: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 60) return { text: 'Moderate', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { text: 'Critical', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const status = getHealthStatus(avgHealthScore);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Project Health Overview</h2>
          <p className="text-sm text-gray-600">Overall health score distribution</p>
        </div>
        <div className="text-center">
          <div className={`text-3xl font-bold ${status.color}`}>{avgHealthScore}</div>
          <div className={`text-sm px-3 py-1 rounded-full ${status.bg} ${status.color}`}>
            {status.text}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={healthData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {healthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          {healthData.map((item) => (
            <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">{item.value}</span>
                <span className="text-sm text-gray-500">
                  ({projects.length > 0 ? Math.round((item.value / projects.length) * 100) : 0}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthScoreCard;
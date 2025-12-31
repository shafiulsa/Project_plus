const HealthIndicator = ({ score, size = 'medium' }) => {
  const getHealthStatus = (score) => {
    if (score >= 80) return { text: 'On Track', color: 'bg-green-500', textColor: 'text-green-700', bgColor: 'bg-green-50' };
    if (score >= 60) return { text: 'At Risk', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgColor: 'bg-yellow-50' };
    return { text: 'Critical', color: 'bg-red-500', textColor: 'text-red-700', bgColor: 'bg-red-50' };
  };

  const sizeClasses = {
    small: 'h-2',
    medium: 'h-3',
    large: 'h-4'
  };

  const status = getHealthStatus(score);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${status.textColor}`}>
          {status.text} ({score}%)
        </span>
        <span className="text-xs text-gray-500">Health Score</span>
      </div>
      
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div 
          className={`${status.color} rounded-full ${sizeClasses[size]} transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-500">
        <span>0%</span>
        <span>Critical</span>
        <span>60%</span>
        <span>80%</span>
        <span>100%</span>
      </div>
      
      <div className="flex justify-between text-xs text-gray-500">
        <span className="w-1/5 text-center">Critical</span>
        <span className="w-1/5 text-center">At Risk</span>
        <span className="w-3/5 text-center">On Track</span>
      </div>
    </div>
  );
};

export default HealthIndicator;
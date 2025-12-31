import { FolderOpen, FileText, AlertCircle, Search } from 'lucide-react';

const EmptyState = ({ 
  title = 'No data found',
  message = 'Get started by creating your first item.',
  icon = 'folder',
  action = null 
}) => {
  const icons = {
    folder: FolderOpen,
    file: FileText,
    alert: AlertCircle,
    search: Search
  };

  const Icon = icons[icon];

  return (
    <div className="text-center py-12">
      <div className="mx-auto h-24 w-24 text-gray-300">
        <Icon className="w-full h-full" />
      </div>
      <h3 className="mt-4 text-lg font-medium text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto">
        {message}
      </p>
      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
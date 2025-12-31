'use client';

import { useAuth } from '../../contexts/AuthContext'; 
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  BarChart3,
  FolderKanban,
  AlertTriangle,
  MessageSquare,
  Users,
  Shield,
  Calendar,
  CheckCircle,
  FileText,
  Settings
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const { user } = useAuth();
  const pathname = usePathname();

  const adminNavItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: Home },
    { name: 'Projects', href: '/admin/projects', icon: FolderKanban },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Risks', href: '/admin/risks', icon: AlertTriangle },
    { name: 'Reports', href: '/admin/reports', icon: BarChart3 },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  const employeeNavItems = [
    { name: 'Dashboard', href: '/employee/dashboard', icon: Home },
    { name: 'Projects', href: '/employee/projects', icon: FolderKanban },
    { name: 'Check-ins', href: '/employee/checkins', icon: CheckCircle },
    { name: 'Risks', href: '/employee/risks', icon: AlertTriangle },
    { name: 'Calendar', href: '/employee/calendar', icon: Calendar },
  ];

  const clientNavItems = [
    { name: 'Dashboard', href: '/client/dashboard', icon: Home },
    { name: 'Projects', href: '/client/projects', icon: FolderKanban },
    { name: 'Feedback', href: '/client/feedback', icon: MessageSquare },
    { name: 'Reports', href: '/client/reports', icon: FileText },
  ];

  const getNavItems = () => {
    switch (user?.role) {
      case 'admin':
        return adminNavItems;
      case 'employee':
        return employeeNavItems;
      case 'client':
        return clientNavItems;
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className={`
      ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
      lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-30 
      w-64 bg-white border-r border-gray-200 overflow-y-auto 
      transition-transform duration-200 ease-in-out
    `}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">ProjectPulse</h2>
            <p className="text-xs text-gray-500 capitalize">{user?.role} Panel</p>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600' 
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="px-3 py-2">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
              Quick Stats
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Active Projects</span>
                <span className="text-sm font-semibold text-gray-900">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Pending Tasks</span>
                <span className="text-sm font-semibold text-gray-900">5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Health Score</span>
                <span className="text-sm font-semibold text-green-600">85%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
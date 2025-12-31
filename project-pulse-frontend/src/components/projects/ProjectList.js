'use client';

import ProjectCard from './ProjectCard';
// import EmptyState from '@/components/common/EmptyState';
import { Plus } from 'lucide-react';
import EmptyState from '../common/EmptyState';
const ProjectList = ({ projects, onDelete, onCreate }) => {
  if (projects.length === 0) {
    return (
      <EmptyState
        title="No projects found"
        message="Get started by creating your first project."
        icon="folder"
        action={
          onCreate && (
            <button
              onClick={onCreate}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Project
            </button>
          )
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project._id}
            project={project}
            onDelete={() => onDelete && onDelete(project._id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
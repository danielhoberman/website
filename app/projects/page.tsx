import { getProjectsByStatus } from '@/lib/projects';
import ProjectList from '@/components/ProjectList';

export const metadata = {
  title: 'Projects',
  description: 'Current and completed projects',
};

export default function ProjectsPage() {
  const inProgressProjects = getProjectsByStatus('in-progress');
  const completedProjects = getProjectsByStatus('completed');

  return (
    <div className="container">
      <h1 className="page-title">Projects</h1>

      <section className="projects-section">
        <h2 className="section-title">In Progress</h2>
        <ProjectList projects={inProgressProjects} />
      </section>

      <section className="projects-section">
        <h2 className="section-title">Completed</h2>
        <ProjectList projects={completedProjects} />
      </section>
    </div>
  );
}


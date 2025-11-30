import { Project } from '@/lib/projects';

interface ProjectListProps {
  projects: Project[];
}

export default function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return <p className="empty-state">No projects in this category.</p>;
  }

  return (
    <ul className="project-list">
      {projects.map((project, index) => (
        <li key={index} className="project-item">
          <div className="project-content">
            <h3 className="project-title">
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h3>
            <p className="project-description">{project.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}


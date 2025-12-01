'use client';

import ProjectList from '@/components/ProjectList';
import { getProjectsByStatus } from '@/lib/projects';

// Define the colors for the theme
const LAUNCH_COLOR = '#ff6b6b'; // Red/Orange for launching
const COMPLETE_COLOR = '#00bcd4'; // Cyan/Blue for completed

// We assume getProjectsByStatus and ProjectList are available client-side or mocked
// If getProjectsByStatus reads from a database/filesystem, you should pass the data 
// from the Server Component, but we'll stick to calling it here for simplicity
// based on the original code structure.

export default function ProjectContent() {
  const inProgressProjects = getProjectsByStatus('in-progress');
  const completedProjects = getProjectsByStatus('completed');

  return (
    <div className="container project-launch-theme">
      <h1 className="page-title">Mission Control</h1>

      {/* --- Section: Launch In Progress (In-Progress Projects) --- */}
      <section className="projects-section launch-section">
        <h2 className="section-title launch-title">
            <span className="icon"></span> Launch In Progress ({inProgressProjects.length})
        </h2>
        {/* We assume ProjectList renders the projects */}
        <ProjectList projects={inProgressProjects} />
      </section>

      <hr className="space-divider" />

      {/* --- Section: Successful Landings (Completed Projects) --- */}
      <section className="projects-section completed-section">
        <h2 className="section-title completed-title">
            <span className="icon"></span> Successful Landings ({completedProjects.length})
        </h2>
        <ProjectList projects={completedProjects} />
      </section>

      <style jsx global>{`
        /* Define CSS Variables for Theming */
        .project-launch-theme {
          --launch-color: ${LAUNCH_COLOR};
          --complete-color: ${COMPLETE_COLOR};
        }
        
        /* Section Titles */
        .page-subtitle {
            font-style: italic;
            color: #6c757d;
            margin-bottom: 40px;
        }

        .section-title {
          font-size: 1.8em;
          padding-bottom: 10px;
          margin-bottom: 20px;
          border-bottom: 3px solid;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        /* Launch Theme Styles */
        .launch-title {
          color: var(--launch-color);
          border-bottom-color: var(--launch-color);
        }
        
        .launch-title .icon {
          animation: pulse-fire 1.5s infinite alternate;
        }

        /* Completed Theme Styles */
        .completed-title {
          color: var(--complete-color);
          border-bottom-color: var(--complete-color);
        }
        
        /* Visual Divider */
        .space-divider {
            border: none;
            height: 1px;
            background: linear-gradient(to right, 
                var(--launch-color) 0%, 
                #f0f0f0 50%, 
                var(--complete-color) 100%
            );
            margin: 40px 0;
            opacity: 0.5;
        }

        /* Keyframe for animation */
        @keyframes pulse-fire {
          from {
            transform: scale(1);
            opacity: 1;
          }
          to {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}
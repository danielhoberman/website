// Removed imports for getProjectsByStatus and ProjectList
import ProjectContent from './projectContent'; // Import the new client component

export const metadata = {
  title: 'Projects | Mission Control',
  description: 'Tracking current missions and completed projects.',
};

export default function ProjectsPage() {
  // Data fetching and layout logic moved to ProjectContent.tsx
  return <ProjectContent />;
}
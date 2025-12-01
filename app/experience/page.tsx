import ExperienceContent from "./experienceContent";

// This is the static metadata, exported from a Server Component file.
export const metadata = {
  title: 'Career Launch: Mission Log',
  description: 'Professional experience and roles, presented as a mission launch sequence.',
};

// This is the Page component, which remains a Server Component by default.
export default function ExperiencePage() {
  // It renders the imported Client Component which handles the styling logic.
  return <ExperienceContent />;
}
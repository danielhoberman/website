export interface Project {
  title: string;
  description: string;
  link?: string;
  status: 'in-progress' | 'completed';
}

export const projects: Project[] = [
  {
    title: 'Moo',
    description: 'Creating a programming language with AI-first features. Building a new language designed from the ground up to integrate AI capabilities seamlessly.',
    link: 'https://github.com/danielhoberman/moo',
    status: 'in-progress',
  },
  {
    title: 'TinyTorch',
    description: 'Tiny version of PyTorch for learning the internals of machine learning systems. A DIY deep learning framework built from scratch to understand automatic differentiation, tensor operations, and foundational ML components.',
    link: 'https://github.com/danielhoberman/TinyTorch',
    status: 'in-progress',
  },
  {
    title: 'Chess Engine',
    description: 'A Python chess engine implemented with Pygame, featuring interactive gameplay and core chess logic. The engine is being developed with reference to techniques and concepts from the Chess Programming Wiki.',
    link: 'https://github.com/danielhoberman/chess-engine',
    status: 'in-progress',
  },
  {
    title: 'Gumba',
    description: 'A project focused on solving handwritten math expressions using computer vision and machine learning techniques.',
    link: 'https://github.com/danielhoberman/gumba',
    status: 'in-progress',
  },
];

export function getProjectsByStatus(status: 'in-progress' | 'completed'): Project[] {
  return projects.filter((project) => project.status === status);
}


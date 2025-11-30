export interface Project {
  title: string;
  description: string;
  link?: string;
  status: 'in-progress' | 'completed';
}

export const projects: Project[] = [
  {
    title: 'Moo',
    description: 'An in-progress attempt at creating a programming language with AI-first features. Building a new language designed from the ground up to integrate AI capabilities seamlessly.',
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
    description: 'A simple chess program implemented in Python using Pygame. Features chess game logic and interactive gameplay.',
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


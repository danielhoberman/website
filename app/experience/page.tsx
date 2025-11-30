export const metadata = {
  title: 'Experience',
  description: 'Professional experience and roles',
};

interface Experience {
  title: string;
  company: string;
  dates: string;
  summary: string;
}

const experiences: Experience[] = [
  {
    title: 'Software Engineer II',
    company: 'Smartsheet',
    dates: 'February 2023 - Present',
    summary: 'Building and maintaining software solutions at Smartsheet. Contributing to product development and engineering excellence.',
  },
  {
    title: 'Software Engineering Intern',
    company: 'Smartsheet',
    dates: 'Summer 2022',
    summary: 'Internship experience working on software development projects and learning industry best practices.',
  },
  {
    title: 'Research Assistant',
    company: 'Washington State University (WSU)',
    dates: '2020 - 2021',
    summary: 'Conducted research projects at Washington State University, contributing to academic research initiatives.',
  },
];

export default function ExperiencePage() {
  return (
    <div className="container">
      <h1 className="page-title">Experience</h1>
      <ul className="experience-list">
        {experiences.map((exp, index) => (
          <li key={index} className="experience-item">
            <div className="experience-header">
              <h2 className="experience-title">{exp.title}</h2>
              <span className="experience-company">{exp.company}</span>
            </div>
            <p className="experience-dates">{exp.dates}</p>
            <p className="experience-summary">{exp.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}


export const metadata = {
  title: 'Home',
  description: 'Personal website and blog',
};

export default async function Home() {

  return (
    <div className="container">
      <div className="experience-bio">
        <p>
          I'm a software engineer at Smartsheet, focused on building technology that has a real impact. I work primarily with graph databases to support AI systems, designing robust solutions that scale and perform efficiently.
        </p>
  
        <p>
          My interests span machine learning, deep learning frameworks, programming language design, and database engineering. I enjoy diving into the inner workings of systems and sharing what I learn along the way.
        </p>
  
        <p className="contact-info">
          Feel free to reach out via{' '}
          <a href="mailto:daniel.j.hoberman@gmail.com" target="_blank" rel="noopener noreferrer">Email</a>
          {' '}or connect with me on{' '}
          <a href="https://www.linkedin.com/in/daniel-hoberman" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
        </p>
      </div>
    </div>
  );
}  

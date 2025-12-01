'use client'; 

// Interfaces and Data
interface Experience {
  title: string;
  company: string;
  companyLink: string;
  dates: string;
  status: 'active' | 'completed' | 'launch';
}

const experiences: Experience[] = [
  {
    title: 'Software Engineer II',
    company: 'Smartsheet',
    companyLink: 'https://www.smartsheet.com',
    dates: 'February 2023',
    status: 'launch',
  },
  {
    title: 'Software Engineering Intern',
    company: 'Smartsheet',
    companyLink: 'https://www.smartsheet.com',
    dates: 'Summer 2022',
    status: 'completed',
  },
  {
    title: 'Research Assistant',
    company: 'Washington State University (WSU)',
    companyLink: 'https://wsu.edu',
    dates: '2020 - 2021',
    status: 'completed',
  },
];

// Helper component
const MissionStatus = ({ status }: { status: Experience['status'] }) => {
  switch (status) {
    case 'launch':
      return (
        <span className="mission-status launch">
          Active Mission
        </span>
      );
    case 'completed':
      return (
        <span className="mission-status completed">
          Mission Complete
        </span>
      );
    default:
      return null;
  }
};

// Item component
const MissionItem = ({ exp }: { exp: Experience }) => {
  const isActiveMission = exp.status === 'launch';
  const progressWidth = isActiveMission ? '75%' : '100%'; 

  return (
    <li className={`experience-item mission-item ${exp.status}`}>
      <div className="mission-stage-line">
        <div className="line-connector" />
        <div className={`line-dot ${isActiveMission ? 'active-core' : 'completed-core'}`} />
      </div>

      <div className="experience-content">
        <div className="experience-header">
          <h2 className="experience-title">{exp.title}</h2>
          <MissionStatus status={exp.status} />
        </div>
        
        <a
          href={exp.companyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="experience-company"
        >
          {exp.company}
        </a>
        <p className="experience-dates">{exp.dates}</p>

        {isActiveMission && (
          <div className="mission-progress-bar">
            <div className="progress-label">Launch In Progress</div>
            <div className="progress-track">
              <div 
                className="progress-fill" 
                style={{ width: progressWidth }}
              />
            </div>
          </div>
        )}
      </div>
    </li>
  );
};

// Main Client Component
export default function ExperienceContent() {
  return (
    <div className="container">
      <h1 className="page-title">Mission Log</h1>
      <p className="page-subtitle">Tracking professional launch stages and completed missions.</p>
      <ul className="experience-list mission-list">
        {experiences.map((exp, index) => (
          <MissionItem key={index} exp={exp} />
        ))}
      </ul>

      {/* CSS remains here */}
      <style jsx global>{`
        /* --- Colors --- */
        .mission-item.launch {
          --mission-primary-color: #ff6b6b; /* Rocket Red/Orange */
        }
        .mission-item.completed {
          --mission-primary-color: #00bcd4; /* Space Blue/Cyan */
        }
        
        /* --- Layout --- */
        .mission-list {
          list-style: none;
          padding: 0;
          position: relative;
        }

        /* Vertical timeline line */
        .mission-list::before {
          content: '';
          position: absolute;
          left: 10px; /* Aligns with the dots */
          top: 0;
          bottom: 0;
          width: 2px;
          background-color: #e0e0e0;
        }

        .mission-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 25px;
          padding-left: 30px; /* Space for the line and dot */
          position: relative;
        }
        
        /* --- Stage Indicators (Dots and Line) --- */
        .mission-stage-line {
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 20px;
          display: flex;
          justify-content: center;
        }

        .line-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 3px solid #fff; /* White ring */
          z-index: 10;
          position: absolute;
          top: 4px; /* Adjust vertical position */
        }

        .active-core {
          background-color: var(--mission-primary-color);
          box-shadow: 0 0 8px var(--mission-primary-color); /* Glowing effect */
        }
        .completed-core {
          background-color: var(--mission-primary-color);
        }

        /* --- Content & Progress Bar --- */
        .experience-content {
          flex-grow: 1;
        }
        
        .experience-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
        }

        .mission-status {
          font-weight: bold;
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 0.9em;
          color: white;
        }
        .mission-status.launch {
          background-color: var(--mission-primary-color);
        }
        .mission-status.completed {
          background-color: #00bcd4; /* Different completed color */
        }

        .mission-progress-bar {
          margin-top: 8px;
          font-size: 0.85em;
        }
        .progress-label {
            margin-bottom: 4px;
            font-style: italic;
            color: var(--mission-primary-color);
        }
        .progress-track {
          height: 8px;
          background-color: #f0f0f0;
          border-radius: 4px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background-image: linear-gradient(90deg, #ffc371, var(--mission-primary-color));
          transition: width 1s ease-out;
        }
      `}</style>
    </div>
  );
}
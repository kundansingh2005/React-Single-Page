const Projects = () => {
  const projects = [
    {
      title: "Railway Parking Management System",
      description:
        "A smart parking management system that allows users to book parking slots, calculate parking fees, manage vehicle records, and view parking history.",
      tech: "React, Node.js, Express.js, MongoDB",
      link: "https://github.com/kundansingh2005/Parking_management_system",
    },
    {
      title: "Event Seating Planner",
      description:
        "A web application that helps organizers efficiently arrange seating for events by managing guests, tables, and seating layouts.",
      tech: "React.js, JavaScript, CSS",
      link: "https://github.com/kundansingh2005/Event-seating-Planner",
    },
    {
      title: "Weather App",
      description:
        "A responsive weather application that provides real-time weather information and forecasts using weather APIs.",
      tech: "React.js, API Integration, CSS",
      link: "https://github.com/kundansingh2005/weather-app",
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span className="tech-stack">{project.tech}</span>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
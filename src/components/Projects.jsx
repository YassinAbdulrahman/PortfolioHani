function Projects({ content }) {
  const { projects, ui } = content;
  return (
    <section className="section reveal" id="projects">
      <div className="container">
        <p className="section-label">{ui.experienceLabel}</p>
        <div className="section-heading"><h2>{ui.experienceTitle}</h2><p>{ui.experienceLead}</p></div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-card__image project-card__image--${project.color}`} aria-label={`${project.title} image placeholder`} role="img">
                <span>{String(index + 1).padStart(2, '0')}</span><div className="project-card__shape" />
              </div>
              <div className="project-card__details"><p className="project-card__meta">{project.company}<br />{project.date}</p><h3>{project.title}</h3><p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

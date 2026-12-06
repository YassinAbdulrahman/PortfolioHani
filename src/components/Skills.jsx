function Skills({ content }) {
  const { skills, ui } = content;
  return (
    <section className="section section--muted reveal" id="skills">
      <div className="container">
        <p className="section-label">{ui.skillsLabel}</p>
        <h2>{ui.skillsTitle}</h2>
        <div className="skill-grid">
          {skills.map((skill, index) => <article className="skill-card" key={skill}><span>0{index + 1}</span><h3>{skill}</h3></article>)}
        </div>
      </div>
    </section>
  );
}

export default Skills;

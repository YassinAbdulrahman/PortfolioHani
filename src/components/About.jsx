function About({ content }) {
  const { profile, ui } = content;
  return (
    <section className="section reveal" id="about">
      <div className="container two-column">
        <p className="section-label">{ui.aboutLabel}</p>
        <div>
          <h2>{ui.aboutTitle}</h2>
          <p className="body-copy">{profile.bio} {ui.aboutExtra}</p>
          <p className="body-copy">{profile.education}</p>
          <p className="body-copy">{profile.qualifications}<br />{ui.languages} {profile.languages}</p>
        </div>
      </div>
    </section>
  );
}

export default About;

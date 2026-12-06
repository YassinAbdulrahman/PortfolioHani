function Contact({ content }) {
  const { profile, ui } = content;
  return (
    <section className="section contact reveal" id="contact">
      <div className="container contact__inner">
        <p className="section-label">{ui.contactLabel}</p>
        <h2>{ui.contact[0]}<br /><span>{ui.contact[1]}</span></h2>
        <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="social-links">
          <a className="phone-number" href={`tel:${profile.phone.replace(/\s/g, '')}`} dir="ltr">{profile.phone}</a>
          <span>{profile.location}</span>
          {profile.socials.map((social) => <a href={social.href} key={social.label} target="_blank" rel="noreferrer">{social.label} <span>↗</span></a>)}
        </div>
      </div>
    </section>
  );
}

export default Contact;

import portrait from '../assets/PhotoHani.jpeg';

function Hero({ content }) {
  const { profile, ui } = content;
  return (
    <section className="hero section" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__layout">
        <div className="hero__content">
          <p className="eyebrow">{ui.hello} {profile.name}</p>
          <h1>{ui.hero[0]} <span>{ui.hero[1]}</span></h1>
          <p className="hero__lead">{profile.title}. {profile.bio}</p>
          <a className="button" href="#projects">{ui.work} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero__portrait-wrap">
          <div className="hero__portrait-accent" aria-hidden="true" />
          <img className="hero__portrait" src={portrait} alt={profile.name} />
        </div>
      </div>
    </section>
  );
}

export default Hero;

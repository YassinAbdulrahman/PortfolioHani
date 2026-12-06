function Footer({ content }) {
  const { profile, ui } = content;
  return <footer className="footer"><div className="container"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">{ui.back}</a></div></footer>;
}

export default Footer;

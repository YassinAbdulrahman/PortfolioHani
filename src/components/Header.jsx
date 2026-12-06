function Header({ content, onLanguageChange }) {
  const { profile, ui } = content;
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={`${profile.name} ${ui.home}`}>
        {profile.name.split(' ').map((part) => part[0]).join('')}
      </a>
      <nav className="nav" aria-label="Primary navigation">
        <a href="#about">{ui.nav[0]}</a>
        <a href="#projects">{ui.nav[1]}</a>
        <a href="#contact">{ui.nav[2]}</a>
      </nav>
      <button className="language-switch" type="button" onClick={onLanguageChange}>{ui.languageButton}</button>
    </header>
  );
}

export default Header;

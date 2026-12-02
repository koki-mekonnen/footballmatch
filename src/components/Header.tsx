export default function Header() {
    return (
      <header className="header">
        <div className="header__inner">
          <a href="#" className="brand">
            Matchday
          </a>
          <nav className="header__nav" aria-label="Main">
            <a href="#" aria-current="page">
              Sports
            </a>
            <a href="#">In-play</a>
            <a href="#">Results</a>
          </nav>
          <div className="header__actions">
            <button className="btn btn--ghost">Log in</button>
            <button className="btn btn--primary">Join</button>
          </div>
        </div>
      </header>
    );
}
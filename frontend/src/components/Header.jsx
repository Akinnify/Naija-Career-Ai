
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="page-header">
      <p className="eyebrow">NAIJACAREER AI</p>

      <h1>Find opportunities that fit your skills.</h1>

      <p>
        Discover job opportunities, see how your skills
        compare, and identify what to learn next.
      </p>

      <nav className="header-navigation">
        <Link to="/admin/login">Admin Access</Link>
      </nav>
    </header>
  );
}

export default Header;

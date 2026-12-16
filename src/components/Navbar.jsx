import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="brand" onClick={closeMenu}>BlogSpace</Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/posts" onClick={closeMenu}>Blogs</NavLink>
          <Link to="/new-post" onClick={closeMenu}>Create post</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

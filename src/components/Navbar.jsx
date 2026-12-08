
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Cpu } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Experience", path: "/experience" },
  { name: "Education", path: "/education" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Research", path: "/research" },
  { name: "Achievements", path: "/achievements" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">

      <NavLink
        to="/"
        className="logo"
        onClick={() => setOpen(false)}
      >
        <Cpu size={36} />
        UR<span>.AI</span>
      </NavLink>

      <div className={`nav-links ${open ? "active" : ""}`}>

        {links.map((link) => (

          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-item selected" : "nav-item"
            }
            onClick={() => setOpen(false)}
          >
            {link.name}
          </NavLink>

        ))}

      </div>

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X size={32} /> : <Menu size={32} />}
      </button>

    </nav>
  );
}

import { navLinks, contacts } from "../data/contacts";
import "../styles/header.css";

export default function Header() {
  return (
    <header>
      <nav id="nav">
        <div className="containerHeader">
          <div className="nav-links" id="navLinks">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>

          <div className="containerContacts">
            {contacts.map(({ title, href, icon: Icon, external }) => (
              <a
                key={title}
                href={href}
                className="contactLink"
                title={title}
                aria-label={title}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

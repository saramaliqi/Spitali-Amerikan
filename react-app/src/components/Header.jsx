import { useState } from "react";

const pages = [
  { file: "index.html", name: "Kryefaqja" },
  { file: "departments.html", name: "Departamentet" },
  { file: "staff.html", name: "Stafi" },
  { file: "about.html", name: "Rreth nesh" },
  { file: "contact.html", name: "Terminet" }
];

function Header({ siteUrl }) {
  // Menuja hapet dhe mbyllet vetëm në ekrane të vogla, si në faqet HTML.
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="logo" href={siteUrl + "index.html"}>
        <img src={siteUrl + "images/ikonat/logo.png"} alt="Spitali Amerikan, kthehu në kryefaqe" />
      </a>

      <nav className={isMenuOpen ? "main-nav menu-open" : "main-nav"} aria-label="Navigimi kryesor">
        {pages.map((page) => (
          <a
            key={page.file}
            className={page.file === "staff.html" ? "active" : undefined}
            href={siteUrl + page.file}
          >
            {page.name}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <a className="button button-primary header-contact" href={siteUrl + "contact.html"}>
          Na kontakto
          <span className="button-icon">
            <img src={siteUrl + "images/ikonat/phone.png"} alt="" />
          </span>
        </a>
        <button className="menu-button" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <img src={siteUrl + "images/ikonat/menu.png"} alt="" />
          <span>{isMenuOpen ? "Mbyll" : "Menu"}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;

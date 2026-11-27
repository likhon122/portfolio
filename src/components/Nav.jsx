"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "home", text: "Home" },
  { href: "resume", text: "Resume" },
  { href: "projects", text: "Projects" },
  { href: "services", text: "Services" },
  { href: "contact", text: "Contact" },
];

const Nav = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    links.forEach((link) => {
      const el = document.getElementById(link.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="flex gap-8">
      {links.map((link) => (
        <a
          key={link.href}
          href={`#${link.href}`}
          onClick={(e) => scrollToSection(e, link.href)}
          className={`${
            link.href === activeSection &&
            "text-accent border-b-2 border-accent"
          } font-medium hover:text-accent uppercase transition-all cursor-pointer`}
        >
          {link.text}
        </a>
      ))}
    </nav>
  );
};

export default Nav;

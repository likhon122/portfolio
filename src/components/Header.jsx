"use client";

import Nav from "./Nav";
import { Button } from "./ui/button";
import MobileNav from "./MobileNav";

const Header = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="py-8 xl:py-12 fixed top-0 left-0 right-0 z-40 bg-primary/95 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="cursor-pointer"
        >
          <h1 className="text-4xl font-semibold">
            Likhon<span className="text-accent">.me</span>
          </h1>
        </a>

        {/* Desktop Nav and Hire me button */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
          >
            <Button>Hire Me</Button>
          </a>
        </div>

        {/* Mobile Nav */}
        <div className="flex xl:hidden flex-col">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;

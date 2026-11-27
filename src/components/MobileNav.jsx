"use client";

import { useState, useEffect } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CiMenuBurger } from "react-icons/ci";
import { DialogTitle, DialogDescription } from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

const links = [
  { href: "home", text: "Home" },
  { href: "resume", text: "Resume" },
  { href: "projects", text: "Projects" },
  { href: "services", text: "Services" },
  { href: "contact", text: "Contact" },
];

const MobileNav = () => {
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
    <Sheet>
      <SheetTrigger>
        <CiMenuBurger className="text-[27px] text-accent" />
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        {/* Visually Hidden Dialog Title for accessibility */}
        <VisuallyHidden>
          <DialogTitle>Navigation Menu</DialogTitle>
        </VisuallyHidden>

        {/* Dialog Description */}
        <VisuallyHidden>
          <DialogDescription>
            This is the navigation menu for the mobile version of the site.
          </DialogDescription>
        </VisuallyHidden>

        {/* Logo */}
        <div className="py-10">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "home")}
            className="cursor-pointer"
          >
            <h1 className="text-3xl font-semibold">
              Likhon<span className="text-accent">.me</span>
            </h1>
          </a>
        </div>
        <nav className="flex flex-col gap-8 items-center">
          {links.map((link) => (
            <SheetClose asChild key={link.href}>
              <a
                href={`#${link.href}`}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`${
                  link.href === activeSection &&
                  "text-accent border-b-2 border-accent"
                } font-medium hover:text-accent uppercase transition-all cursor-pointer`}
              >
                {link.text}
              </a>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;

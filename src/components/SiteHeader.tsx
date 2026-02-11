import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Actualités", href: "#actualites" },
  { label: "Inscriptions", href: "#inscriptions" },
  { label: "Horaires", href: "#horaires" },
  { label: "Contact", href: "#contact" },
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-primary-foreground/10">
      <div className="container flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-2 font-display font-900 text-xl text-primary-foreground tracking-tight">
          <span className="text-accent text-2xl font-black">ESHG</span>
          <span className="text-primary-foreground">Judo</span>
        </a>
        <nav aria-label="Navigation principale">
          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-primary-foreground/80 hover:text-accent font-display font-semibold text-sm uppercase tracking-wider transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {/* Mobile toggle */}
          <button
            className="md:hidden text-primary-foreground p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-primary/98 backdrop-blur-md border-t border-primary-foreground/10 animate-fade-in">
          <ul className="flex flex-col items-center gap-4 py-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-primary-foreground/80 hover:text-accent font-display font-semibold text-base uppercase tracking-wider transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;

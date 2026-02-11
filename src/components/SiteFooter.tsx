const SiteFooter = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-display font-black text-xl">
              <span className="text-accent">ESHG</span> Judo
            </span>
            <address className="not-italic text-primary-foreground/70 text-sm mt-2 space-y-1">
              <p>Salle Christian D'ORIOLA, Rue des sports, 44115 Haute-Goulaine</p>
              <p>
                <a href="tel:+33651227953" className="hover:text-accent transition-colors">06 51 22 79 53</a>
                {" · "}
                <a href="mailto:eshgjudo@gmail.com" className="hover:text-accent transition-colors">eshgjudo@gmail.com</a>
              </p>
            </address>
          </div>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/eshgjudo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/70 hover:text-accent text-sm font-display font-semibold transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/eshgjudo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/70 hover:text-accent text-sm font-display font-semibold transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
        <p className="text-center text-primary-foreground/40 text-xs mt-8">
          © {new Date().getFullYear()} ESHG Judo — Tous droits réservés
        </p>
      </div>
    </footer>
  );
};

export default SiteFooter;

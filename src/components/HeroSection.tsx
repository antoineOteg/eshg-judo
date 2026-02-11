import heroImage from "@/assets/hero-judo.png";

const disciplines = ["Judo", "Jujitsu", "Self-Défense", "Renforcement Musculaire"];

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroImage}
        alt="Judokas à l'entraînement"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative z-10 container text-center py-20">
        <div className="space-y-4 animate-fade-in-up">
          <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-accent-foreground tracking-tight leading-none">
            <span className="text-gradient">ESHG Judo</span>
          </h1>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {disciplines.map((d) => (
              <span
                key={d}
                className="bg-accent/20 border border-accent/40 text-accent-foreground px-4 py-1.5 rounded-full font-display font-semibold text-sm uppercase tracking-wider backdrop-blur-sm"
              >
                {d}
              </span>
            ))}
          </div>
          <p className="text-accent-foreground/80 text-lg md:text-xl max-w-xl mx-auto mt-6 font-body">
            Découvrez notre club familial sur Haute-Goulaine !
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#inscriptions"
              className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground font-display font-bold px-8 py-3 rounded-lg text-base uppercase tracking-wider transition-all hover:scale-105"
            >
              Je m'inscris
            </a>
            <a
              href="#actualites"
              className="inline-block border-2 border-accent-foreground/30 hover:border-accent text-accent-foreground font-display font-bold px-8 py-3 rounded-lg text-base uppercase tracking-wider transition-all hover:scale-105"
            >
              En savoir plus
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

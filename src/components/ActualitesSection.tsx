const ActualitesSection = () => {
  return (
    <section id="actualites" className="py-20 bg-background">
      <div className="container">
        <h2 className="font-display font-black text-3xl md:text-4xl text-foreground text-center mb-2">
          <span className="text-gradient">Actualités</span>
        </h2>
        <p className="text-muted-foreground text-center mb-10">
          Suivez les <span className="font-semibold text-accent">dernières nouvelles</span> du club
        </p>
        <div className="max-w-lg mx-auto bg-card rounded-xl shadow-lg overflow-hidden border border-border">
          <iframe
            className="w-full"
            height="500"
            title="Flux Facebook du club"
            frameBorder="0"
            allowFullScreen
            scrolling="no"
            allow="encrypted-media"
            src="https://www.facebook.com/plugins/page.php?href=http%3A%2F%2Fwww.facebook.com%2F1588923154688877&tabs=timeline&width=500&height=500&small_header=true&hide_cover=false&show_facepile=true"
          />
          <p className="text-center text-muted-foreground text-xs py-3 font-display uppercase tracking-wider">
            Défiler pour voir plus
          </p>
        </div>
      </div>
    </section>
  );
};

export default ActualitesSection;

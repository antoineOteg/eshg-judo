import { ClipboardList } from "lucide-react";

const InscriptionsSection = () => {
  return (
    <section id="inscriptions" className="py-20 bg-background">
      <div className="container text-center">
        <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-2">
          <span className="text-gradient">Inscriptions</span>
        </h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Rejoignez notre club familial ! Les inscriptions se font via Hello Asso.
        </p>
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 max-w-2xl mx-auto shadow-lg">
          <ClipboardList size={48} className="text-accent mx-auto mb-4" />
          <h3 className="font-display font-bold text-xl text-foreground mb-3">
            Comment s'inscrire ?
          </h3>
          <ol className="text-left text-foreground space-y-3 mb-8 list-decimal list-inside">
            <li>Remplissez le formulaire d'inscription ci-dessous</li>
            <li>Téléchargez-le et déposez-le sur <span className="font-semibold text-accent">Hello Asso</span></li>
            <li>Fournissez un certificat médical d'aptitude au judo</li>
          </ol>
          <a
            href="#inscription-form"
            className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground font-display font-bold px-8 py-3 rounded-lg text-base uppercase tracking-wider transition-all hover:scale-105"
          >
            Je m'inscris
          </a>
        </div>
      </div>
    </section>
  );
};

export default InscriptionsSection;

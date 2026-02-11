import { Phone, Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 section-dark">
      <div className="container">
        <h2 className="font-display font-black text-3xl md:text-4xl text-section-alt-foreground text-center mb-10">
          <span className="text-gradient">Contact</span>
        </h2>
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Contact info */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-xl text-section-alt-foreground">
              Retrouvez-nous
            </h3>
            <address className="not-italic space-y-4">
              <a
                href="tel:+33651227953"
                className="flex items-center gap-3 text-section-alt-foreground/80 hover:text-accent transition-colors"
              >
                <Phone size={20} className="text-accent shrink-0" />
                <span>06 51 22 79 53</span>
              </a>
              <a
                href="mailto:eshgjudo@gmail.com"
                className="flex items-center gap-3 text-section-alt-foreground/80 hover:text-accent transition-colors"
              >
                <Mail size={20} className="text-accent shrink-0" />
                <span>eshgjudo@gmail.com</span>
              </a>
              <a
                href="https://www.google.com/maps/place/6+Rue+des+Sports,+44115+Haute-Goulaine/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-section-alt-foreground/80 hover:text-accent transition-colors"
              >
                <MapPin size={20} className="text-accent shrink-0 mt-0.5" />
                <span>
                  Salle Christian D'ORIOLA,<br />
                  Rue des sports,<br />
                  44115 HAUTE-GOULAINE
                </span>
              </a>
            </address>
            <div className="flex gap-4 pt-4">
              <a
                href="https://www.facebook.com/eshgjudo"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card hover:bg-accent text-foreground hover:text-accent-foreground font-display font-semibold px-5 py-2 rounded-lg text-sm transition-all"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/eshgjudo"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card hover:bg-accent text-foreground hover:text-accent-foreground font-display font-semibold px-5 py-2 rounded-lg text-sm transition-all"
              >
                Instagram
              </a>
            </div>
          </div>
          {/* Map embed */}
          <div className="rounded-xl overflow-hidden border border-border shadow-lg">
            <iframe
              title="Localisation ESHG Judo"
              width="100%"
              height="350"
              style={{ border: 0 }}
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2714.5!2d-1.4231346!3d47.1997094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4805e69b9a2cc5f9%3A0x58fc412696cc384e!2s6%20Rue%20des%20Sports%2C%2044115%20Haute-Goulaine!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

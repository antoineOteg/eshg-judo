import { useState, useRef } from "react";
import { ClipboardList, Download, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";

const InscriptionFormSection = () => {
  const [categorie, setCategorie] = useState<string>("");
  const [transportHopital, setTransportHopital] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleDownload = () => {
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });
    data["transportHopital"] = transportHopital;
    data["categorieInscription"] = categorie;

    const lines = [
      "=== FORMULAIRE D'INSCRIPTION ESHG JUDO ===",
      "",
      "--- Informations personnelles ---",
      `Nom : ${data.nom || ""}`,
      `Prénom : ${data.prenom || ""}`,
      `Responsable légal : ${data.resp_legal || "Non concerné"}`,
      `Date de naissance : ${data.date_naissance || ""}`,
      `Lieu de naissance : ${data.lieu_naissance || ""}`,
      `Nationalité : ${data.nationalite || ""}`,
      "",
      "--- Adresse ---",
      `Adresse : ${data.adresse || ""}`,
      `Code postal : ${data.code_postal || ""}`,
      `Ville : ${data.ville || ""}`,
      "",
      "--- Contact ---",
      `Téléphone fixe : ${data.tel || ""}`,
      `Portable : ${data.portable || ""}`,
      `E-mail : ${data.email || ""}`,
      "",
      `N° sécurité sociale : ${data.secu || ""}`,
      "",
      "--- Personnes à prévenir en cas d'urgence ---",
      `1ère personne : ${data.nomPrenom1erPersonne || ""} — Tél : ${data.tel1erPersonne || ""} — Lien : ${data.lien1erPersonne || ""}`,
      `2ème personne : ${data.nomPrenom2emePersonne || ""} — Tél : ${data.tel2emePersonne || ""} — Lien : ${data.lien2emePersonne || ""}`,
      "",
      `Transport hôpital autorisé : ${transportHopital === "oui" ? "Oui" : transportHopital === "non" ? "Non" : "Non renseigné"}`,
      "",
      `Catégorie : ${categorie === "enfant" ? "Enfant (2013-2022)" : categorie === "adulte" ? "Adulte (avant 2013)" : "Non renseigné"}`,
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inscription-eshg-${data.nom || "formulaire"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="inscription-form" className="py-20 bg-background">
      <div className="container max-w-3xl">
        <h2 className="font-display font-black text-3xl md:text-4xl text-foreground text-center mb-2">
          <span className="text-gradient">Inscription</span>
        </h2>
        <p className="text-muted-foreground text-center mb-2">Formulaire d'inscription</p>
        <p className="text-muted-foreground text-center text-sm mb-1">
          Formulaire à compléter, télécharger et déposer sur <span className="font-semibold text-accent">Hello Asso</span>
        </p>
        <p className="text-muted-foreground text-center text-xs mb-10">
          Les champs marqués d'un <span className="text-accent font-bold">*</span> sont obligatoires
        </p>

        <form ref={formRef} onSubmit={(e) => e.preventDefault()} className="space-y-8">
          {/* Informations personnelles */}
          <Fieldset legend="Informations personnelles">
            <FormRow label="Nom" required>
              <Input name="nom" autoComplete="family-name" required />
            </FormRow>
            <FormRow label="Prénom" required>
              <Input name="prenom" autoComplete="given-name" required />
            </FormRow>
            <FormRow label="Responsable légal" hint="Laisser vide si non concerné">
              <Input name="resp_legal" autoComplete="name" />
            </FormRow>
            <FormRow label="Date de naissance" required>
              <Input name="date_naissance" type="date" autoComplete="bday" required />
            </FormRow>
            <FormRow label="Lieu de naissance" required>
              <Input name="lieu_naissance" required />
            </FormRow>
            <FormRow label="Nationalité" required>
              <Input name="nationalite" required />
            </FormRow>
          </Fieldset>

          {/* Adresse */}
          <Fieldset legend="Adresse">
            <FormRow label="Adresse" required>
              <Input name="adresse" autoComplete="street-address" required />
            </FormRow>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormRow label="Code postal" required hint="5 chiffres">
                <Input name="code_postal" inputMode="numeric" pattern="\d{5}" maxLength={5} autoComplete="postal-code" required />
              </FormRow>
              <FormRow label="Ville" required>
                <Input name="ville" autoComplete="address-level2" required />
              </FormRow>
            </div>
          </Fieldset>

          {/* Contact */}
          <Fieldset legend="Contact">
            <FormRow label="Téléphone fixe">
              <Input name="tel" type="tel" autoComplete="tel" inputMode="tel" maxLength={10} />
            </FormRow>
            <FormRow label="Portable" required>
              <Input name="portable" type="tel" autoComplete="tel-national" inputMode="tel" maxLength={10} required />
            </FormRow>
            <FormRow label="Adresse e-mail" required>
              <Input name="email" type="email" autoComplete="email" required />
            </FormRow>
          </Fieldset>

          {/* Sécu */}
          <Fieldset legend="Sécurité sociale">
            <FormRow label="N° sécurité sociale" required hint="Sans ponctuation ni espaces">
              <Input name="secu" inputMode="numeric" pattern="[0-9]{10,15}" maxLength={15} autoComplete="off" required />
            </FormRow>
          </Fieldset>

          {/* Urgence */}
          <Fieldset legend="Personnes à prévenir en cas d'urgence">
            <p className="text-sm font-display font-semibold text-foreground mb-2">1ère personne <span className="text-accent">*</span></p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <FormRow label="Nom et Prénom" required>
                <Input name="nomPrenom1erPersonne" required />
              </FormRow>
              <FormRow label="Téléphone" required>
                <Input name="tel1erPersonne" type="tel" inputMode="tel" maxLength={10} required />
              </FormRow>
              <FormRow label="Lien de parenté" required>
                <Input name="lien1erPersonne" required />
              </FormRow>
            </div>

            <p className="text-sm font-display font-semibold text-foreground mb-2">2ème personne</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <FormRow label="Nom et Prénom">
                <Input name="nomPrenom2emePersonne" />
              </FormRow>
              <FormRow label="Téléphone">
                <Input name="tel2emePersonne" type="tel" inputMode="tel" maxLength={10} />
              </FormRow>
              <FormRow label="Lien de parenté">
                <Input name="lien2emePersonne" />
              </FormRow>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-foreground">
                Autorisez-vous le club à faire transporter le licencié à l'hôpital en cas de blessure ?
              </p>
              <RadioGroup value={transportHopital} onValueChange={setTransportHopital} className="flex gap-6">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="oui" id="ouiHopital" />
                  <Label htmlFor="ouiHopital">Oui</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="non" id="nonHopital" />
                  <Label htmlFor="nonHopital">Non</Label>
                </div>
              </RadioGroup>
            </div>
          </Fieldset>

          {/* Catégorie */}
          <Fieldset legend="Choix de la catégorie">
            <p className="text-sm text-muted-foreground mb-4">
              Les enfants nés en 2013 ont la possibilité de choisir entre les cours Enfants ou Adultes (des essais sont possibles en début d'année), contactez-nous pour plus d'infos.
            </p>
            <RadioGroup value={categorie} onValueChange={setCategorie} className="space-y-3">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="enfant" id="enfantInput" />
                <Label htmlFor="enfantInput">Enfant né·e entre 2013 et 2022</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="adulte" id="adulteInput" />
                <Label htmlFor="adulteInput">Adulte né·e avant 2013</Label>
              </div>
            </RadioGroup>
          </Fieldset>

          {/* Sections conditionnelles */}
          {categorie === "enfant" && (
            <Fieldset legend="Inscription enfant">
              <p className="text-muted-foreground text-sm">
                Section enfant — des informations complémentaires pourront vous être demandées lors du dépôt sur Hello Asso.
              </p>
            </Fieldset>
          )}
          {categorie === "adulte" && (
            <Fieldset legend="Inscription adulte">
              <p className="text-muted-foreground text-sm">
                Section adulte — des informations complémentaires pourront vous être demandées lors du dépôt sur Hello Asso.
              </p>
            </Fieldset>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              type="button"
              onClick={handleDownload}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-display font-bold uppercase tracking-wider"
              size="lg"
            >
              <Download size={18} />
              Télécharger le formulaire
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

/* ─── Sub-components ─── */

const Fieldset = ({ legend, children }: { legend: string; children: React.ReactNode }) => (
  <fieldset className="border border-border rounded-xl p-6 space-y-4">
    <legend className="font-display font-bold text-foreground px-2 text-lg">{legend}</legend>
    {children}
  </fieldset>
);

const FormRow = ({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-1">
    <Label className="text-foreground">
      {label}
      {required && <span className="text-accent ml-1 font-bold">*</span>}
    </Label>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

export default InscriptionFormSection;

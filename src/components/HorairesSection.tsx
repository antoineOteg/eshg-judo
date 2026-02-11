import { Clock } from "lucide-react";

interface CourseProps {
  name: string;
  note?: string;
  schedules: { day: string; time: string; extra?: string }[];
}

const courses: CourseProps[] = [
  {
    name: "Pré-judo (2020 — 2021)",
    schedules: [
      { day: "Mercredi", time: "16h - 17h" },
      { day: "Samedi", time: "10h - 11h", extra: "Cours commun pré-judo/poussinets — en cours d'ouverture" },
    ],
  },
  {
    name: "Poussinet·te (2018 — 2019)",
    schedules: [
      { day: "Mercredi", time: "15h - 16h" },
      { day: "Samedi", time: "10h - 11h", extra: "Cours commun pré-judo/poussinets — en cours d'ouverture" },
    ],
  },
  {
    name: "Poussin·e (2016 — 2017)",
    schedules: [
      { day: "Mardi", time: "18h - 19h" },
      { day: "Jeudi", time: "18h - 19h30", extra: "Cours commun poussins/benjamins" },
    ],
  },
  {
    name: "Benjamin·e (2014 — 2015)",
    schedules: [
      { day: "Mardi", time: "19h - 20h" },
      { day: "Jeudi", time: "18h - 19h30", extra: "Cours commun poussins/benjamins" },
    ],
  },
  {
    name: "Self-Défense",
    note: "À partir de 13 ans — 1 fois par mois",
    schedules: [{ day: "Vendredi", time: "20h - 21h30" }],
  },
  {
    name: "Judo Adulte",
    note: "À partir de 13 ans — 3 fois / mois",
    schedules: [{ day: "Vendredi", time: "20h - 21h30" }],
  },
  {
    name: "Ju-Jitsu",
    note: "À partir de 13 ans — 3 fois / mois",
    schedules: [{ day: "Mercredi", time: "20h - 21h30" }],
  },
  {
    name: "Cours à la carte (renfo ou perfectionnement)",
    note: "À partir de 13 ans",
    schedules: [{ day: "Lundi", time: "20h35 - 21h35" }],
  },
  {
    name: "Sport à Nath' (Sport Santé / Adapté)",
    note: "Certificat médical avec indication particulière",
    schedules: [
      { day: "Mardi", time: "16h30 - 17h30" },
      { day: "Jeudi", time: "9h30 - 10h30" },
      { day: "Samedi", time: "11h - 12h", extra: "En cours d'ouverture" },
    ],
  },
];

const CourseCard = ({ course }: { course: CourseProps }) => (
  <div className="bg-card rounded-xl p-5 border border-border hover:border-accent/40 transition-colors shadow-sm">
    <h3 className="font-display font-bold text-foreground text-lg mb-1">{course.name}</h3>
    {course.note && (
      <p className="text-accent font-display text-sm font-semibold mb-3">{course.note}</p>
    )}
    <div className="space-y-2">
      {course.schedules.map((s, i) => (
        <div key={i}>
          {i > 0 && <span className="text-muted-foreground text-xs font-display uppercase">et/ou</span>}
          <div className="flex items-center gap-2 text-sm">
            <Clock size={14} className="text-accent shrink-0" />
            <span className="font-semibold text-foreground">{s.day}</span>
            <span className="text-muted-foreground">—</span>
            <span className="text-foreground">{s.time}</span>
          </div>
          {s.extra && (
            <p className="text-muted-foreground text-xs ml-6">{s.extra}</p>
          )}
        </div>
      ))}
    </div>
  </div>
);

const HorairesSection = () => {
  return (
    <section id="horaires" className="py-20 section-dark">
      <div className="container">
        <h2 className="font-display font-black text-3xl md:text-4xl text-section-alt-foreground text-center mb-2">
          <span className="text-gradient">Horaires</span>
        </h2>
        <p className="text-section-alt-foreground/70 text-center mb-4 max-w-2xl mx-auto">
          Les enfants nés en 2013 ont la possibilité de choisir entre le cours des Benjamins ou Adultes (des essais sont possibles en début d'année), contactez-nous pour plus d'infos.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-10">
          {courses.map((c) => (
            <CourseCard key={c.name} course={c} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HorairesSection;

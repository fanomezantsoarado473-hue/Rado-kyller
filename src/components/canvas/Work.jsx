import { motion } from "framer-motion";

const projects = [
  {
    title: "Gestion Boutique",
    company: "React & Django",
    date: "2023",
    description:
      "Conception et réalisation d’un système complet de gestion de boutique avec dashboard, gestion produits, clients et ventes.",
    tech: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    ],
  },
  {
    title: "Gestion de Stock",
    company: "JSP & MySQL",
    date: "2023",
    description:
      "Application web de gestion de stock avec authentification, ajout, modification et suppression produits.",
    tech: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    ],
  },
  {
    title: "Gestion Vente Cigarettes",
    company: "PHP & MySQL",
    date: "2023",
    description:
      "Système de gestion des ventes avec calcul automatique des bénéfices et statistiques mensuelles.",
    tech: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    ],
  },
  {
    title: "Gestion Actes Naissance & Décès (CUABE)",
    company: "React & Django",
    date: "2024",
    description:
      "Application administrative pour la gestion numérique des actes de naissance et décès avec base de données sécurisée.",
    tech: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    ],
  },
  {
    title: "Gestion Shopping",
    company: "React & Django",
    date: "2026",
    description:
      "Plateforme e-commerce avec panier, paiement simulé et gestion commandes.",
    tech: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    ],
  },
  {
    title: "Gestion Hôpital",
    company: "React & Django",
    date: "2025",
    description:
      "Système de gestion hospitalière incluant patients, médecins, rendez-vous et historique médical.",
    tech: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    ],
  },
  {
    title: "Projets Data Science & Machine Learning",
    company: "Python | AI",
    date: "2024 - 2025",
    description:
      "Développement de modèles de Machine Learning pour l’analyse de données, la prédiction et la classification.",
    tech: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    ],
  },
];

const Work = () => {
  return (
    <section id="projects" className="bg-primary py-24 px-6 sm:px-16">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-secondary text-sm uppercase tracking-widest">
            Depuis 2022
          </p>
          <h2 className="text-white font-black text-4xl sm:text-5xl mt-3">
            Expérience & Projets
          </h2>
          <div className="w-20 h-1 bg-secondary mt-4 rounded-full"></div>
        </motion.div>

        <div className="relative border-l-2 border-secondary/60">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-16 ml-10 relative"
            >
              <div className="absolute -left-4 w-8 h-8 bg-secondary rounded-full border-4 border-primary shadow-lg" />

              <div className="bg-tertiary/80 backdrop-blur-md p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-2 transition duration-300 border border-white/5">

                <h3 className="text-white text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="text-secondary text-sm mb-2">
                  {project.company} | {project.date}
                </p>

                <p className="text-secondary text-[15px] leading-7 mt-4">
                  {project.description}
                </p>

                <div className="flex gap-4 mt-6 flex-wrap">
                  {project.tech.map((icon, i) => (
                    <motion.img
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      src={icon}
                      alt="tech"
                      className="w-8 h-8 bg-white p-1 rounded-full shadow-md"
                    />
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Work;
import { motion } from "framer-motion";

const technologies = [
  {
    name: "HTML",
    level: 90,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"],
  },
  {
    name: "CSS / Tailwind",
    level: 85,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg"],
  },
  {
    name: "JavaScript",
    level: 80,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"],
  },
  {
    name: "React",
    level: 85,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"],
  },
  {
    name: "Django",
    level: 75,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg"],
  },
  {
    name: "React Native",
    level: 70,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"],
  },
  {
    name: "MySQL",
    level: 75,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"],
  },
  {
    name: "Git & GitHub",
    level: 80,
    icon: ["https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"],
  },
  {
    name: "Data Science & ML",
    level: 80,
    icon: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    ],
  },
];

const Tech = () => {
  return (
    <section
      id="skills"
      className="relative bg-primary py-24 px-6 sm:px-16 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-600 opacity-20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-red-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="text-secondary uppercase tracking-widest text-sm">
            Mon expertise
          </p>
          <h2 className="text-white font-black text-4xl sm:text-5xl mt-3">
            Compétences Techniques
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-tertiary/70 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/5 hover:border-secondary transition duration-300"
            >
              {/* ICONS */}
              <div className="flex gap-3 mb-4 flex-wrap">
                {tech.icon.map((icon, i) => (
                  <img
                    key={i}
                    src={icon}
                    alt={tech.name}
                    className="w-8 h-8"
                  />
                ))}
              </div>

              {/* TITLE */}
              <h3 className="text-white text-xl font-bold">
                {tech.name}
              </h3>

              {/* PROGRESS BAR */}
              <div className="w-full bg-black/30 h-3 rounded-full mt-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tech.level}%` }}
                  transition={{ duration: 1 }}
                  className="h-3 rounded-full bg-gradient-to-r from-red-500 to-purple-600"
                />
              </div>

              <p className="text-secondary text-sm mt-2">
                {tech.level}% maîtrise
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tech;
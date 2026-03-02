import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaReact, FaPython } from "react-icons/fa";
import { SiDjango, SiPostgresql } from "react-icons/si";
import radoImage from "../../assets/rado.png";

const fadeIn = (direction = "up", delay = 0) => ({
  hidden: {
    opacity: 0,
    y: direction === "up" ? 50 : 0,
    x:
      direction === "left"
        ? -50
        : direction === "right"
        ? 50
        : 0,
  },
  show: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: "easeOut",
    },
  },
});

const Counter = ({ end, label }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="bg-tertiary/70 backdrop-blur-md p-5 rounded-xl text-center hover:scale-105 transition duration-300 shadow-lg">
      <h4 className="text-[28px] font-bold text-white">
        {count}+
      </h4>
      <p className="text-secondary text-sm">{label}</p>
    </div>
  );
};

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen mx-auto bg-primary py-24 px-6 sm:px-16 overflow-hidden"
    >
      {/* Background Blur Effects */}
      <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-secondary opacity-20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <motion.div
          variants={fadeIn("up")}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-16 text-center lg:text-left"
        >
          <p className="text-secondary uppercase tracking-widest text-sm mb-2">
          </p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] text-[36px]">
            À propos de moi
          </h2>
          <div className="w-24 h-1 bg-secondary mt-4 mx-auto lg:mx-0 rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            whileInView="show"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-secondary to-purple-600 rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-500"></div>
              <img
                src={radoImage}
                alt="Rado"
                className="relative rounded-2xl w-[300px] sm:w-[380px] object-contain border border-secondary shadow-2xl transition duration-500 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-[22px] sm:text-[26px] font-bold text-secondary">
              Développeur Fullstack | React • Django • IA
            </h3>

            <p className="text-secondary leading-[30px]">
              Je suis{" "}
              <span className="text-white font-semibold">
                ANDRIANAIVO Fanomezantsoa Rado
              </span>,
              étudiant en informatique à l’EMIT Fianarantsoa,
              parcours Science des Données et Intelligence Artificielle (SDIA).
            </p>

            <p className="text-secondary leading-[30px]">
              Passionné par le développement web moderne, je conçois des applications
              performantes en utilisant{" "}
              <span className="text-white">React.js</span> et{" "}
              <span className="text-white">Django</span> avec{" "}
              <span className="text-white">PostgreSQL</span>.
            </p>

            {/* TECH STACK */}
            <div className="flex gap-6 pt-4 text-3xl text-secondary">
              <FaReact className="hover:text-cyan-400 transition duration-300 cursor-pointer" />
              <SiDjango className="hover:text-green-500 transition duration-300 cursor-pointer" />
              <FaPython className="hover:text-yellow-400 transition duration-300 cursor-pointer" />
              <SiPostgresql className="hover:text-blue-400 transition duration-300 cursor-pointer" />
            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <Counter end={15} label="Projets réalisés" />
              <Counter end={2} label="Années d’expérience" />
              <Counter end={100} label="Engagement" />
            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4 pt-8">
              <a
                href="#contact"
                className="bg-secondary py-3 px-8 rounded-xl text-white font-bold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
              >
                Me contacter
              </a>

              <a
                href="/cv.pdf"
                download="CV-ANDRIANAIVO-Fanomezantsoa-Rado.pdf"
                className="border border-secondary py-3 px-8 rounded-xl text-secondary font-bold hover:bg-secondary hover:text-white transition duration-300"
              >
                Télécharger CV
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
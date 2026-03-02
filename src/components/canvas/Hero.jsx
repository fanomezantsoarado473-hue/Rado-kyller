import { motion } from "framer-motion";
import profile from "../../assets/profile.png";

const Hero = () => {
  const handleScroll = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e1b4b]" />

      {/* Animated Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[120px] rounded-full top-[-150px] left-[-150px] animate-pulse" />
      <div className="absolute w-[400px] h-[400px] bg-red-600/30 blur-[120px] rounded-full bottom-[-150px] right-[-150px] animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-16">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left max-w-xl"
        >
          <p className="text-gray-400 text-lg tracking-wide">
            👋 Bienvenue, je suis
          </p>

          <h1 className="mt-4 font-bold leading-tight">
            <span className="block text-5xl sm:text-6xl md:text-7xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Rado
            </span>
            <span className="block text-3xl sm:text-4xl md:text-5xl text-gray-400 font-medium mt-2">
              Fanomezantsoa
            </span>
          </h1>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mt-6 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
            Développeur React • Django • IA
          </h2>

          <p className="text-gray-400 mt-6 leading-7">
            Développeur web & mobile avec{" "}
            <span className="text-white font-semibold">1 an d’expérience</span>{" "}
            dans la création d’applications modernes et performantes.
            Spécialisé en{" "}
            <span className="text-white">React.js & React Native</span> pour le frontend et{" "}
            <span className="text-white">Django</span> pour le backend,
            avec base de données{" "}
            <span className="text-white">PostgreSQL</span>.
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
            {["React", "Django", "React Native", "PostgreSQL", "AI"].map(
              (tech, i) => (
                <span
                  key={i}
                  className="px-4 py-1 text-sm bg-white/10 border border-white/10 rounded-full backdrop-blur-md text-gray-300 hover:bg-white/20 transition"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* Buttons */}
          <div className="mt-10 flex gap-6 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-full font-medium transition duration-300 shadow-lg hover:scale-105"
            >
              Me Contacter
            </a>

            <a
              href="#work"
              className="px-8 py-3 border border-white/30 hover:bg-white/10 rounded-full transition duration-300 backdrop-blur-md"
            >
              Voir Projets
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-red-600 blur-3xl opacity-40 rounded-3xl group-hover:opacity-70 transition duration-500"></div>

            <img
              src={profile}
              alt="profile"
              className="relative w-[280px] sm:w-[350px] md:w-[420px] rounded-3xl shadow-2xl border border-white/10"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 flex justify-center w-full">
        <motion.div
          onClick={handleScroll}
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-7 h-12 border-2 border-white/40 rounded-full flex justify-center items-start p-1 cursor-pointer hover:scale-110 transition"
        >
          <div className="w-2 h-2 bg-white rounded-full mt-1"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
import { motion } from "framer-motion";
import { FaLinkedin, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiPhone, FiMapPin } from "react-icons/fi";
import { useState } from "react";

const Contact = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", "b90f30e7-e5bb-4ba5-97c2-7a47ce95c7f1");
    formData.append("subject", "New Portfolio Message");
    formData.append("from_name", "Portfolio Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ Message envoyé avec succès !");
        e.target.reset();
      } else {
        setResult("❌ " + data.message);
      }
    } catch (error) {
      alert("❌ Network error");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-black py-24 px-6"
    >
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-red-600/20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gray-400 uppercase tracking-widest">
          </p>

          <h2 className="text-white text-5xl font-bold mt-4">
            Travaillons Ensemble 🚀
          </h2>

          <p className="text-gray-400 mt-6 leading-7">
            Vous avez un projet ou une opportunité ?
            Je crée des applications modernes, performantes et sécurisées.
          </p>

          {/* 🔥 NEW CONTACT INFO DESIGN */}
          <div className="mt-8 space-y-6 text-gray-300">

            <a
              href="mailto:fanomezantsoarado473@gmail.com"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600/20 text-purple-400 text-xl group-hover:scale-110 transition">
                <MdEmail />
              </div>
              <span className="group-hover:text-white transition">
                fanomezantsoarado473@gmail.com
              </span>
            </a>

            <a
              href="tel:+261385242249"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600/20 text-red-400 text-xl group-hover:scale-110 transition">
                <FiPhone />
              </div>
              <span className="group-hover:text-white transition">
                +261 38 52 422 49
              </span>
            </a>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600/20 text-blue-400 text-xl group-hover:scale-110 transition">
                <FiMapPin />
              </div>
              <span className="group-hover:text-white transition">
                Antsirabe
              </span>
            </div>

          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-6 mt-10">

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center bg-blue-700 rounded-full text-white text-2xl hover:scale-110 transition shadow-lg"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center bg-blue-500 rounded-full text-white text-2xl hover:scale-110 transition shadow-lg"
            >
              <FaFacebook />
            </a>

            <a
              href="https://wa.me/261385242249"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center bg-green-500 rounded-full text-white text-2xl hover:scale-110 transition shadow-lg"
            >
              <FaWhatsapp />
            </a>

          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl"
        >
          <form onSubmit={sendEmail} className="flex flex-col gap-6">

            <input
              type="text"
              name="name"
              placeholder="👤 Votre nom"
              required
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white focus:ring-2 focus:ring-purple-500 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="📧 Votre email"
              required
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white focus:ring-2 focus:ring-red-500 outline-none"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="💬 Votre message..."
              required
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white focus:ring-2 focus:ring-purple-500 resize-none outline-none"
            ></textarea>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="py-3 bg-gradient-to-r from-purple-600 to-red-600 rounded-xl text-white font-semibold shadow-lg"
            >
              {loading ? "Sending..." : "🚀 Envoyer Message"}
            </motion.button>

            {result && (
              <p className="text-center text-sm text-white mt-2">
                {result}
              </p>
            )}

          </form>
        </motion.div>


      </div>
    </section>
  );
};

export default Contact;
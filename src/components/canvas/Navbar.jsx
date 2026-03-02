import { useState } from "react";
import { Link } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navLinks = [
  { id: "home", title: "Accueil" },
  { id: "about", title: "À propos" },
  { id: "skills", title: "Compétences" },
  { id: "projects", title: "Projets" },
  { id: "contact", title: "Contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("Accueil");
  const [toggle, setToggle] = useState(false);

  const handleScroll = (id, title) => {
    setActive(title);
    setToggle(false);

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="w-full fixed top-0 z-50 bg-black/40 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 sm:px-16 py-5 flex justify-between items-center">

        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => {
            setActive("Accueil");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img
            className="h-10 w-10 rounded-full object-cover border-2 border-purple-500"
            src="https://placehold.co/40x40/7C3AED/FFFFFF?text=RN"
            alt="logo"
          />
          <p className="text-white text-xl font-bold tracking-wide">
            RADO 
            <span className="hidden sm:inline text-gray-400 text-base ml-2">
              | Fullstack Developpeur
            </span>
          </p>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden sm:flex gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title
                  ? "text-purple-500"
                  : "text-gray-300"
              } hover:text-purple-400 text-[16px] font-medium cursor-pointer transition duration-300`}
              onClick={() => handleScroll(link.id, link.title)}
            >
              {link.title}
            </li>
          ))}
        </ul>

        {/* MOBILE MENU BUTTON */}
        <div className="sm:hidden flex items-center">
          {toggle ? (
            <XMarkIcon
              className="w-7 h-7 text-white cursor-pointer"
              onClick={() => setToggle(false)}
            />
          ) : (
            <Bars3Icon
              className="w-7 h-7 text-white cursor-pointer"
              onClick={() => setToggle(true)}
            />
          )}
        </div>
      </div>

      {/* MOBILE MENU */}
      {toggle && (
        <div className="sm:hidden bg-black/95 backdrop-blur-xl px-6 py-6 border-t border-gray-700">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className="text-gray-300 hover:text-purple-400 text-lg font-medium cursor-pointer transition duration-300"
                onClick={() => handleScroll(link.id, link.title)}
              >
                {link.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
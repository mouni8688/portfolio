import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Navbar() {

  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {

      const sections = ["about", "skills", "projects", "contact"];

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (section) =>
    active === section
      ? "text-blue-400 font-semibold"
      : "text-gray-300 hover:text-white";

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full backdrop-blur-md bg-black/40 border-b border-gray-800 z-50"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-white">

        <h1 className="text-xl font-bold">Mounika</h1>

        <ul className="flex items-center gap-8">

          <li>
            <a href="#about" className={linkClass("about")}>About</a>
          </li>

          <li>
            <a href="#skills" className={linkClass("skills")}>Skills</a>
          </li>

          <li>
            <a href="#projects" className={linkClass("projects")}>Projects</a>
          </li>

          <li>
            <a href="#contact" className={linkClass("contact")}>Contact</a>
          </li>

          <li>
            <a
              href="/resume.pdf"
              download
              className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition text-white"
            >
              Resume
            </a>
          </li>

        </ul>

      </div>
    </motion.nav>
  );
}

export default Navbar;
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col items-center justify-center 
      bg-gradient-to-r from-black via-gray-900 to-black text-white text-center px-6"
    >

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-bold"
      >
        Hi 👋 I'm Mounika
      </motion.h1>

      <p className="mt-4 text-gray-400 text-lg md:text-xl">
        Full Stack Developer
      </p>

      <div className="mt-8 flex gap-4">

        {/* View Projects */}
        <a
          href="#projects"
          className="px-6 py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
        >
          View Projects
        </a>

        {/* Contact */}
        <a
          href="#contact"
          className="px-6 py-3 border border-gray-500 rounded-lg hover:bg-gray-800 transition"
        >
          Contact Me
        </a>

      </div>

    </section>
  );
}

export default Hero;
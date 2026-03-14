import { 
  FaEnvelope, 
  FaPhoneAlt, 
  FaGithub, 
  FaLinkedin, 
  FaDownload, 
  FaEye 
} from "react-icons/fa";

function About() {
  return (
    <section id="about" className="bg-black text-white py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-6">
          About Me
        </h2>

        <p className="text-gray-400 leading-relaxed mb-10">
          I'm Mounika, a passionate Full Stack Developer currently pursuing MCA.
          I enjoy building modern web applications using technologies like
          React, Node.js and MongoDB. I love solving real-world problems and
          continuously improving my development skills.
        </p>

        {/* Contact Icons */}
        <div className="flex justify-center gap-10 text-3xl mb-12">

          {/* Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=mounirongali99@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 hover:scale-125 transition"
          >
            <FaEnvelope />
          </a>

          {/* Phone */}
          <a
            href="tel:+918688656618"
            className="hover:text-green-400 hover:scale-125 transition"
          >
            <FaPhoneAlt />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/mouni8688"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 hover:scale-125 transition"
          >
            <FaGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/rongali-mounika-845108232"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 hover:scale-125 transition"
          >
            <FaLinkedin />
          </a>

        </div>

        {/* Resume Buttons */}
        <div className="flex justify-center gap-6">

          {/* Preview Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
          >
            <FaEye />
            Preview CV
          </a>

          {/* Download Resume */}
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 border border-gray-500 rounded-lg hover:bg-gray-800 transition"
          >
            <FaDownload />
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
}

export default About;
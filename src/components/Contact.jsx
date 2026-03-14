import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-6">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-10">
          Feel free to reach out if you'd like to collaborate or have any questions.
        </p>

        <div className="flex justify-center gap-8 text-2xl">

          {/* Email */}
          <a
            href="mailto:mounirongali99@gmail.com"
            className="hover:text-blue-400 transition"
          >
            <FaEnvelope />
          </a>

          {/* Phone */}
          <a
            href="tel:+918688656618"
            className="hover:text-green-400 transition"
          >
            <FaPhoneAlt />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/mouni8688"
            target="_blank"
            className="hover:text-gray-300 transition"
          >
            <FaGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/rongali-mounika-845108232"
            target="_blank"
            className="hover:text-blue-500 transition"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
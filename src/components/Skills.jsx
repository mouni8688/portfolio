import { motion } from "framer-motion";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "MongoDB",
  "SQL",
  "Git",
];

function Skills() {
  return (
    <section id="skills" className="bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-10 text-center">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.08 }}
              className="bg-gradient-to-r from-gray-800 to-gray-900 
              border border-gray-700 rounded-xl p-6 text-center 
              shadow-lg"
            >
              <h3 className="text-lg font-semibold">{skill}</h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
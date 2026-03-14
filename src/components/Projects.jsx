import { motion } from "framer-motion";

const projects = [
  {
    title: "Meals App",
    description: "Search meals and view recipe details with videos.",
    tech: "HTML, CSS, JavaScript",
    github: "https://github.com/mouni131199/making_mealsapk",
    live: "https://mouni131199.github.io/making_mealsapk/"
  },
  {
    title: "Employee Review System",
    description: "Admin and employees can give feedback and manage tasks.",
    tech: "EJS, CSS, JavaScript",
    github: "https://github.com/mouni131199/Employee_ReviewSystem",
    live: "https://employeers-yna4.onrender.com/"
  },
  {
    title: "Hospital API",
    description: "Backend API for managing doctors, patients and reports.",
    tech: "Node.js, Express",
    github: "https://github.com/mouni131199/HospitalApi",
    live: "#"
  }
];

function Projects() {
  return (
    <section id="projects" className="bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-gray-800 to-gray-900 
              border border-gray-700 rounded-xl p-6 shadow-lg"
            >

              <h3 className="text-xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-3">
                {project.description}
              </p>

              <p className="text-sm text-gray-500 mb-4">
                {project.tech}
              </p>

              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600"
                >
                  Live
                </a>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
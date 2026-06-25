export default function Home() {
  const projects = [
    {
      title: "Advanced Hospital Emergency Management System",
      description:
        "Hospital management system using Priority Queue, Linked List, Graph, and Tree data structures for efficient patient handling.",
      tech: "Python, Data Structures",
    },
    {
      title: "DKAP Assists",
      description:
        "Multimodal AI interface designed to provide intelligent assistance and workflow automation.",
      tech: "AI, Python",
    },
    {
      title: "SpamShield AI",
      description:
        "Email security suite for spam detection and classification using machine learning techniques.",
      tech: "Machine Learning, Python",
    },
    {
      title: "GEHU Attendance Intelligence Suite",
      description:
        "Attendance analytics platform for tracking and generating useful insights.",
      tech: "Python, Analytics",
    },
  ];

  const skills = [
    "Python",
    "C++",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "MySQL",
    "Git",
    "Data Structures",
    "AI/ML",
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="px-6 py-24 text-center">
        <h1 className="text-5xl md:text-7xl font-bold">
          Aditya Yadav
        </h1>

        <p className="text-xl text-slate-300 mt-6">
          MCA Student | Software Developer | AI Enthusiast
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="border border-white px-6 py-3 rounded-lg"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* About */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>

        <p className="text-slate-300 leading-8">
          I am a Computer Science Engineering student passionate about
          software development, artificial intelligence, problem-solving,
          and building innovative applications. I enjoy developing projects
          that combine data structures, machine learning, and modern web
          technologies to solve real-world problems.
        </p>
      </section>

      {/* Skills */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-8">Skills</h2>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-slate-800 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-16"
      >
        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 p-6 rounded-xl border border-slate-700"
            >
              <h3 className="text-2xl font-semibold">
                {project.title}
              </h3>

              <p className="text-slate-300 mt-4">
                {project.description}
              </p>

              <p className="text-blue-400 mt-4">
                {project.tech}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-8">Education</h2>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <h3 className="text-2xl font-semibold">
            Master of Computer Applicaton
          </h3>

          <p className="text-slate-300 mt-3">
            Graphic Era Hill University
          </p>

          <p className="text-slate-400">
            Computer Science & Engineering
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <p className="mb-3">
            Email: your-adityayadav7017@example.com
          </p>

          <p className="mb-3">
            LinkedIn: linkedin.com/in/your-profile
          </p>

          <p>
            GitHub: github.com/your-username
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 border-t border-slate-800">
        <p className="text-slate-400">
          © 2026 Aditya Yadav. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "A simple portfolio built with Next.js that includes multiple pages, reusable components, and responsive layout sections.",
  },
  {
    title: "Task Manager Interface",
    description:
      "A front-end practice project for organizing daily tasks with clean structure and basic interactive behavior.",
  },
  {
    title: "Product Landing Page",
    description:
      "A modern promotional page designed to practice section layout, typography, and call-to-action elements.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h1>Selected practice work</h1>
            <p className="section-text">
              These examples represent the type of layouts and user interfaces I
              have been practicing while learning front-end development.
            </p>
          </div>

          <div className="cards-grid">
            {projects.map((project) => (
              <article key={project.title} className="card project-card">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

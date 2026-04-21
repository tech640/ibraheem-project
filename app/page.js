import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js"];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Front-End Portfolio</p>
              <h1>I build clean and simple web interfaces.</h1>
              <p className="hero-text">
                Hello, I&apos;m Ibrahim Shneir. This website presents a short
                overview about me, the tools I use, and a few projects I worked
                on while learning front-end development.
              </p>

              <div className="hero-actions">
                <Link href="/about" className="button primary-button">
                  Learn more
                </Link>
                <Link href="/projects" className="button secondary-button">
                  View projects
                </Link>
              </div>
            </div>

            <div className="card highlight-card">
              <h2>Quick Summary</h2>
              <p>
                I enjoy creating responsive pages and improving my skills step
                by step through real practice projects.
              </p>

              <div className="badge-list">
                {skills.map((skill) => (
                  <span key={skill} className="badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">What this website includes</p>
              <h2>A small portfolio with a clear structure</h2>
            </div>

            <div className="cards-grid">
              <article className="card">
                <h3>About Page</h3>
                <p>
                  A short introduction, profile image, and a summary of my main
                  technical skills.
                </p>
              </article>

              <article className="card">
                <h3>Projects Page</h3>
                <p>
                  Example projects that reflect the kind of work I practiced
                  during my learning journey.
                </p>
              </article>

              <article className="card">
                <h3>Reusable Components</h3>
                <p>
                  Shared layout parts such as the navigation bar and footer for
                  a more organized code structure.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

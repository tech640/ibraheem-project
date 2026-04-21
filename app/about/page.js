import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const skills = [
  "HTML structure and semantic tags",
  "CSS styling and layout",
  "JavaScript basics and interactivity",
  "React component-based development",
  "Next.js routing and page organization",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="section">
        <div className="container about-grid">
          <div className="profile-card card">
            <Image
              src="/profile.jpg"
              alt="Portrait of Ibrahim Shneir"
              width={260}
              height={260}
              className="profile-image"
              priority
            />
            <h1>Ibrahim Shneir</h1>
            <p className="muted-text">Front-End Developer Learner</p>
          </div>

          <div className="content-card card">
            <p className="eyebrow">About me</p>
            <h2>Focused on learning by building real pages</h2>
            <p>
              I am interested in front-end development and I like turning ideas
              and designs into clear web pages. My goal is to keep improving my
              coding skills through practice and small portfolio projects.
            </p>
            <p>
              This project was built with Next.js to show a structured multi-page
              website using reusable components, image handling, and modern page
              layout.
            </p>

            <h3 className="subheading">Main skills</h3>
            <ul className="skills-list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

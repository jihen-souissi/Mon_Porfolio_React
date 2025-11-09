import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/home.css";
import profileImg from "../assets/profile.png";

export default function Home() {
  return (
    <div className="home-page">
      {/* Navbar affichée en haut */}
      <Navbar />

      {/* Contenu principal */}
      <main className="home-content">
        <section className="intro-section">
          <div className="intro-text">
            <h1>Bienvenue sur mon portfolio 👋</h1>
            <p>
              Je suis <strong>Jihen Swissi</strong>, étudiante en Informatique de Gestion
              spécialisée en <strong>Business Intelligence</strong>.
            </p>
            <p>
              Passionnée par le développement web et les technologies modernes,
              je conçois des applications claires, intuitives et fonctionnelles.
            </p>
          </div>

          <div className="intro-photo">
            <img src={profileImg} alt="Jihen Swissi" /> 
          </div>
        </section>

        <section className="skills-section">
          <h2>Mes Compétences 💻</h2>
          <ul>
            <li>React.js</li>
            <li>JavaScript / HTML / CSS</li>
            <li>Python & R</li>
            <li>SQL / PL-SQL</li>
            <li>Business Intelligence (Power BI, Tableau)</li>
          </ul>
        </section>
      </main>

      {/* Footer affiché en bas */}
      <Footer />
    </div>
  );
}

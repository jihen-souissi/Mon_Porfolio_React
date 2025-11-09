import React from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/projectDetails.css";

// Import des images locales
import pharmaStockImg from "../assets/pharmaStock.jpg";
import ordivaImg from "../assets/logoORDIVA.png";
import skyRouteImg from "../assets/SkyRoute.jpg";
import gestContactImg from "../assets/GestContact.jpg";

export default function ProjectDetail() {
  const { id } = useParams();

  const projects = [
    {
      id: 1,
      title: "PharmaStock",
      description:
        "PharmaStock est une application web complète pour gérer les stocks de produits pharmaceutiques. Elle permet de suivre les ventes, gérer les commandes et visualiser les données via un tableau de bord interactif. L'application est développée avec React pour le front-end et Node.js + Express pour le back-end, avec MongoDB comme base de données.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      image: pharmaStockImg,
      link: "https://github.com/",
    },
    {
      id: 2,
      title: "ORDIVA",
      description:
        "ORDIVA est une application web pour la gestion de vente de chaussures, sacs et ceintures. Elle permet le suivi des produits, des commandes et la gestion des stocks. Le projet est réalisé avec HTML, CSS et JavaScript pour le front-end, et PHP pour le back-end.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP"],
      image: ordivaImg,
      link: "https://github.com/jihen-souissi/projet-web-Ordiva",
    },
    {
      id: 3,
      title: "SkyRoute",
      description:
        "SkyRoute est un projet VB.NET destiné à gérer les réservations et les vols d’une agence de voyage. Il inclut une gestion complète des rôles utilisateur et administrateur, avec une interface Windows Forms ergonomique et une base de données SQL Server pour stocker les informations des vols et des clients.",
      technologies: ["VB.NET", "Windows Forms", "SQL Server"],
      image: skyRouteImg,
      link: "https://github.com/jihen-souissi/projetvbagencedevoyage",
    },
    {
      id: 4,
      title: "Gestion de contacts",
      description:
        "Gestion de contacts est une application Java Swing permettant d’ajouter, modifier et supprimer des contacts. Les données sont stockées dans une base SQLite. Le projet met l’accent sur une interface utilisateur intuitive, la validation des entrées et la gestion efficace des informations des contacts.",
      technologies: ["Java", "Swing", "SQLite"],
      image: gestContactImg,
      link: "https://github.com/",
    },
  ];

  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div>
        <Navbar />
        <div className="project-notfound">
          <h2>Projet introuvable 😢</h2>
          <Link to="/projects" className="back-btn">
            ← Retour
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      <Navbar />

      <main className="project-detail-content">
        <h1 className="project-title">{project.title}</h1>

        <div className="project-main">
          <img
            src={project.image}
            alt={project.title}
            className="project-image"
          />
          <div className="project-info">
            <p className="project-description">{project.description}</p>

            <h3>Technologies utilisées :</h3>
            <ul className="tech-list">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="github-link"
            >
              Voir sur GitHub
            </a>

            <Link to="/projects" className="back-btn">
              ← Retour aux projets
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

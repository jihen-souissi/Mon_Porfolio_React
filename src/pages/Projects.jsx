import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/projects.css";
import pharmaStock from "../assets/pharmaStock.jpg";
import ordiva from "../assets/logoORDIVA.png";
import skyroute from "../assets/SkyRoute.jpg";
import gestContact from "../assets/GestContact.jpg";


const Projects = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("Tous");

  const projects = [
    {
      id: 1,
      title: "PharmaStock",
      description:
        "Site web pour gérer les stocks de produits pharmaceutiques et visualiser les ventes.",
      image:
        pharmaStock,
      category: "Web",
    },
    {
      id: 2,
      title: "ORDIVA",
      description:
        "Application de vente de chaussures, sacs et ceintures avec suivi des produits et commandes.",
      image:
        ordiva,
      category: "Web",
    },
    {
      id: 3,
      title: "SkyRoute",
      description:
        "Projet VB.NET pour gérer les réservations et vols d’une agence de voyage, avec rôles utilisateur et admin.",
      image:
      skyroute,
      category: "VB.NET",
    },
    {
      id: 4,
      title: "Gestion de contacts",
      description:
        "Application Java Swing permettant d’ajouter, modifier et supprimer des contacts avec interface intuitive.",
      image:
      gestContact,
      category: "Java",
    },
  ];

  const filteredProjects =
    filter === "Tous"
      ? projects
      : projects.filter((p) => p.category === filter);

  const handleDetails = (id) => {
    navigate(`/project/${id}`);
  };

  return (
    <div className="projects-page">
      <Navbar />

      <main className="projects-content">
        <h1 className="projects-title">Mes projets académiques</h1>
        <p className="projects-description">
          Voici une sélection de projets que j’ai réalisés au cours de ma formation en Informatique de Gestion.
          Chacun reflète ma passion pour le développement et l’apprentissage continu des nouvelles technologies.
        </p>

        {/* Filtre des catégories */}
        <div className="filter-bar">
          {["Tous", "Java", "Web", "VB.NET"].map((cat) => (
            <button
              key={cat}
              className={filter === cat ? "active" : ""}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <button
                  className="details-button"
                  onClick={() => handleDetails(project.id)}
                >
                  Voir détails
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;

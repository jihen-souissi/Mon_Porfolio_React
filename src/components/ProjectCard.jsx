
import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6, width: 300 }}>
      <h3>{project.title}</h3>
      <p>{project.short}</p>
      <Link to={`/project/${project.id}`}>Voir le projet</Link>
    </div>
  );
}

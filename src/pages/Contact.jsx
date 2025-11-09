import React, { useState } from "react";
import "../styles/contact.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Envoi du message", form);
    setStatus("✅ Votre message a été envoyé (simulation)");
    setForm({ name: "", email: "", message: "" });
    // Pour backend réel :
    // fetch('/api/contact', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(form) })
  };

  return (
    <div className="contact-page">
      <Navbar />
      <main className="contact-content">
        <h1>Contactez-moi</h1>
        <p>
          Vous pouvez m’envoyer un message via ce formulaire pour toute demande
          ou question. Je vous répondrai dès que possible.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Nom"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Votre message"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Envoyer</button>
        </form>

        {status && <p className="status">{status}</p>}
      </main>
      <Footer />
    </div>
  );
}

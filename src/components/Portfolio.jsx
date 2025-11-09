
import React, { useState } from "react";
import "../styles/Portfolio.css";

const ALL_PROJECTS = [
  { id: 1, title: "AI Chatbot Development", category: "Artificial Intelligence", img: "https://images.unsplash.com/photo-1762330467572-5199bc772a20?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hhdGJvdCUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600" },
  { id: 2, title: "Blockchain Payment System", category: "Blockchain", img: "https://media.istockphoto.com/id/2182857765/photo/bitcoin-payment-person-using-smart-phone-to-pay-with-crypro.webp?a=1&b=1&s=612x612&w=0&k=20&c=DTFsNOYa4BbE30LXqy3z0brwbGiL1gVB8RiBtTlreGw=" },
  { id: 3, title: "Mobile App UX Design", category: "UI/UX", img: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dWklMkZ1eCUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600" },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState({ open: false, project: null });

  const categories = ["All", ...Array.from(new Set(ALL_PROJECTS.map(p => p.category)))];

  const projects = activeFilter === "All"
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter(p => p.category === activeFilter);

  const handleImgError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://via.placeholder.com/1200x800?text=Project+Image";
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <h2>Our Portfolio</h2>

      <div className="portfolio-filters" role="tablist" aria-label="Filter projects">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
            onClick={() => setActiveFilter(cat)}
            aria-pressed={activeFilter === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {projects.map(p => (
          <article key={p.id} className="portfolio-card" aria-hidden={lightbox.open}>
            <button
              className="card-inner"
              onClick={() => setLightbox({ open: true, project: p })}
              aria-label={`Open ${p.title}`}
              type="button"
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="card-img"
                onError={handleImgError}
              />
              <div className="card-overlay">
                <h3>{p.title}</h3>
                <p className="card-cat">{p.category}</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {lightbox.open && (
        <div className="lightbox" onClick={() => setLightbox({ open: false, project: null })}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox({ open: false, project: null })}>✕</button>
            <img src={lightbox.project.img} alt={lightbox.project.title} onError={handleImgError} />
            <div className="lightbox-meta">
              <h3>{lightbox.project.title}</h3>
              <p>Category: {lightbox.project.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
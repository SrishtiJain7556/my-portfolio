// ===== CONFIG =====
// Change this to your backend URL after deploying on Render
const API_BASE = "http://localhost:3000";

// ===== LOAD PROJECTS FROM BACKEND =====
async function loadProjects() {
  const grid = document.getElementById("projects-grid");

  try {
    const res = await fetch(${API_BASE}/api/projects);
    if (!res.ok) throw new Error("Failed to fetch");

    const projects = await res.json();

    if (projects.length === 0) {
      grid.innerHTML = <p class="loading">No projects yet. Add them via the API!</p>;
      return;
    }

    grid.innerHTML = ""; // Clear loading text

    projects.forEach((p, i) => {
      const techTags = p.tech_stack
        .split(",")
        .map(t => <span>${t.trim()}</span>)
        .join("");

      const card = document.createElement("div");
      card.className = "project-card";
      card.style.animationDelay = ${i * 0.1}s;

      card.innerHTML = `
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="project-tech">${techTags}</div>
        ${p.github_link ? <a href="${p.github_link}" target="_blank" class="project-link">View on GitHub →</a> : ""}
      `;

      grid.appendChild(card);
    });

  } catch (err) {
    console.error("Error loading projects:", err);
    grid.innerHTML = `
      <p class="error-msg">⚠️ Could not load projects. Make sure your backend is running.<br/>
      <small>(${err.message})</small></p>
    `;
  }
}

// ===== SMOOTH SCROLL HIGHLIGHT FOR NAV =====
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.style.color = "";
    if (link.getAttribute("href") === #${current}) {
      link.style.color = "#e8e8f0";
    }
  });
});

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  loadProjects();
});
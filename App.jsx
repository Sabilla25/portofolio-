
import React from 'react';
import './style.css';

export default function App() {
  return (
    <div className="container">
      <header className="hero">
        <h1>Sabilla Arfiana</h1>
        <p>Creative Portfolio | Photo & Video Editing | MC | VO Talent</p>
        <a href="#projects" className="btn">View My Work</a>
      </header>
      <section id="services">
        <h2>Services</h2>
        <ul>
          <li>Photo Editing</li>
          <li>Video Editing</li>
          <li>Flyer & Banner Design</li>
          <li>MC & Voice Over Talent</li>
        </ul>
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <p>Coming Soon: My best works will be here!</p>
      </section>
      <footer>
        <p>© 2025 Sabilla Arfiana | All Rights Reserved</p>
      </footer>
    </div>
  );
}

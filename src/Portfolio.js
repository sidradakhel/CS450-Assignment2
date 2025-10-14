import React, { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        
        {
          title: 'Weather Finder',
          image: `${process.env.PUBLIC_URL}/weather.jpg`,
          description:
            'Simple app that shows current weather for a city using a public API.',
          technologies: ['HTML', 'CSS', 'JS (fetch)'],
          demo: '#',
          code: '#',
        },
        {
          title: 'Task To-Do List',
          image: `${process.env.PUBLIC_URL}/task.jpg`,
          description:
            'Task list app with add, remove, and toggle complete.',
          technologies: ['JavaScript', 'DOM', 'localStorage'],
          demo: '#',
          code: '#',
        },
      ],
    };
  }

  render() {
    const { projects } = this.state;

    return (
      <section id="portfolio" className="portfolio-section">
        <div className="portfolio-container">
          <h2 className="portfolio-title">Projects</h2>
          <div className="project-grid">
            {projects.map((p, i) => (
              <article key={i} className="project-card">
                <div className="project-media">
                  <img src={p.image} alt={`${p.title} screenshot`} />
                </div>
                <div className="project-body">
                  <h3 className="project-name">{p.title}</h3>
                  <p className="project-desc">{p.description}</p>
                  <div className="tech-list">
                    {p.technologies.map((t, idx) => (
                      <span key={idx} className="tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-actions">
                  <a
                    className="btn small primary"
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>
                  <a
                    className="btn small ghost"
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source Code
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
}

export default Portfolio;

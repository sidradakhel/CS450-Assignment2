import React, { Component } from 'react';
import './About.css';

class About extends Component {
  render() {
    return (
      <section className="about-section">
        <h2 className="section-title">About Me</h2>

        <div className="about-wrap">
          {/* Professional Image (placeholder) */}
          <img
            className="photo-card"
            src={`${process.env.PUBLIC_URL}/sidra.jpg`}              
            alt="Sidra Dakhel professional headshot"
          />
          {/* If you have a real image, replace the div above with:
              <img className="photo-card" src="/me.jpg" alt="Your professional headshot" />
          */}

          {/* Text + visual elements */}
          <div className="about-right">
            <p className="lead">
              Hi, my name is <strong>Sidra Dakhel</strong>, and I am front-end developer who enjoys building clean,
              responsive, and accessible experiences. I have a passion for creating user-friendly interfaces.
            </p>
            <p>
              I am always eager to learn new technologies and improve my skills.
            </p>

            <h3 className="subheading">Skills &amp; Technologies</h3>
            <div className="skills">
              <span className="chip">React</span>
              <span className="chip">JavaScript</span>
              <span className="chip">HTML5</span>
              <span className="chip">CSS3</span>
              <span className="chip">Node.js</span>
              <span className="chip">Git</span>
            </div>

            <div className="about-cta">
              <a className="btn primary" href="#" onClick={(e) => e.preventDefault()}>
                Download Resume
              </a>
              <a className="btn ghost" href="#" onClick={(e) => e.preventDefault()}>
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default About;

import '../styles/About.css'

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <p className="section-subtitle">Get to know me</p>
        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-image">
              <div className="avatar-placeholder">FI</div>
            </div>
            <div className="experience-badge">
              <span className="exp-number">2+</span>
              <span className="exp-text">Years of Experience</span>
            </div>
          </div>
          <div className="about-content">
            <h3>Full Stack Developer </h3>
            <p>
              I'm a passionate full-stack developer based in Dhaka, Bangladesh. I love building
              digital products that are both beautiful and functional. My focus is on creating
              seamless user experiences with clean, maintainable code.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to
              open source projects, or sharing my knowledge through blog posts and community talks.
            </p>
            <div className="about-info">
              <div className="info-item">
                <span className="info-label">Name</span>
                <span className="info-value">Foridul Islam</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">foridulislamdise880@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">Dhaka, Bangladesh</span>
              </div>
              <div className="info-item">
                <span className="info-label">Available</span>
                <span className="info-value available">For Freelance</span>
              </div>
            </div>
             <a href="/public/ForidulCV.pdf" className="btn btn-primary" download>Download CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

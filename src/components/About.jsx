import { Target, Lightbulb, Heart, Award, CheckCircle } from 'lucide-react'
import './About.css'

const About = () => {
  const values = [
    {
      icon: <Target size={28} />,
      title: 'Mission Driven',
      description: 'Committed to delivering exceptional results that exceed expectations.'
    },
    {
      icon: <Lightbulb size={28} />,
      title: 'Innovation',
      description: 'Embracing cutting-edge technologies to create forward-thinking solutions.'
    },
    {
      icon: <Heart size={28} />,
      title: 'Passion',
      description: 'Pouring creativity and dedication into every project we undertake.'
    },
    {
      icon: <Award size={28} />,
      title: 'Excellence',
      description: 'Striving for perfection in design, development, and delivery.'
    }
  ]

  const highlights = [
    'Award-winning design team',
    'Agile development methodology',
    'Dedicated project managers',
    '24/7 support availability',
    'Transparent communication',
    'On-time delivery guarantee'
  ]

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-label">About Us</span>
            <h2 className="about-title">
              We Create Digital Experiences That 
              <span className="gradient-text"> Inspire & Engage</span>
            </h2>
            <p className="about-description">
              Founded with a vision to bridge the gap between creativity and technology, 
              FRD has evolved into a full-service digital agency. We partner with 
              businesses of all sizes to craft compelling digital solutions that drive 
              growth and success.
            </p>
            <p className="about-description">
              Our team of passionate designers, developers, and strategists work 
              collaboratively to transform your ideas into reality. We believe in 
              the power of design to communicate, connect, and convert.
            </p>

            <div className="about-highlights">
              {highlights.map((item, index) => (
                <div key={index} className="highlight-item">
                  <CheckCircle size={20} className="highlight-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn btn-primary">
              Work With Us
            </a>
          </div>

          <div className="about-visual">
            <div className="about-image-grid">
              <div className="about-image main-image">
                <div className="image-placeholder gradient-bg">
                  <span>Creative Team</span>
                </div>
              </div>
              <div className="about-image secondary-image">
                <div className="image-placeholder">
                  <span>Our Office</span>
                </div>
              </div>
              <div className="experience-badge">
                <div className="badge-number">5+</div>
                <div className="badge-text">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>

        <div className="values-section">
          <h3 className="values-title">Our Core Values</h3>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

import { ArrowRight, Play, Sparkles, Star, Zap } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="hero-gradient"></div>
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge animate-fade-in-up">
            <Sparkles size={16} />
            <span>Welcome to the Future</span>
          </div>

          <h1 className="hero-title animate-fade-in-up delay-100">
            Crafting Digital
            <span className="gradient-text"> Excellence</span>
            <br />
            For Your Business
          </h1>

          <p className="hero-description animate-fade-in-up delay-200">
            We transform ideas into stunning digital experiences. From innovative 
            web solutions to captivating designs, we help businesses thrive in 
            the digital landscape with creativity and precision.
          </p>

          <div className="hero-cta animate-fade-in-up delay-300">
            <a href="#contact" className="btn btn-primary btn-lg">
              Start Your Project
              <ArrowRight size={20} />
            </a>
            <a href="#portfolio" className="btn btn-secondary btn-lg">
              <Play size={20} />
              View Our Work
            </a>
          </div>

          <div className="hero-stats animate-fade-in-up delay-400">
            <div className="hero-stat">
              <div className="stat-number">150+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-in delay-200">
          <div className="hero-card main-card">
            <div className="card-header">
              <div className="card-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
            <div className="card-content">
              <div className="card-icon">
                <Zap size={32} />
              </div>
              <h3>Innovation First</h3>
              <p>Building tomorrow's solutions today</p>
            </div>
          </div>

          <div className="hero-card floating-card card-1 animate-float">
            <Star size={24} className="text-accent" />
            <span>5.0 Rating</span>
          </div>

          <div className="hero-card floating-card card-2 animate-float delay-200">
            <div className="success-icon">✓</div>
            <span>Project Delivered</span>
          </div>

          <div className="hero-card floating-card card-3 animate-float delay-400">
            <div className="avatar-stack">
              <div className="avatar">J</div>
              <div className="avatar">A</div>
              <div className="avatar">M</div>
            </div>
            <span>+120 Clients</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-indicator">
          <div className="scroll-dot"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}

export default Hero

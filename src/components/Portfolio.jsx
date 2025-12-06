import { useState } from 'react'
import { ExternalLink, Github, Eye } from 'lucide-react'
import './Portfolio.css'

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Design' },
    { id: 'app', label: 'Mobile Apps' },
    { id: 'brand', label: 'Branding' }
  ]

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      description: 'A modern e-commerce solution with seamless checkout experience.',
      tags: ['React', 'Node.js', 'Stripe'],
      color: '#6366f1'
    },
    {
      id: 2,
      title: 'Finance Dashboard',
      category: 'web',
      description: 'Interactive dashboard for real-time financial analytics.',
      tags: ['Vue.js', 'D3.js', 'Python'],
      color: '#8b5cf6'
    },
    {
      id: 3,
      title: 'Health & Fitness App',
      category: 'app',
      description: 'Mobile app for tracking workouts and nutrition goals.',
      tags: ['React Native', 'Firebase'],
      color: '#22c55e'
    },
    {
      id: 4,
      title: 'Startup Branding',
      category: 'brand',
      description: 'Complete brand identity for a tech startup company.',
      tags: ['Logo Design', 'Brand Guide'],
      color: '#f59e0b'
    },
    {
      id: 5,
      title: 'Restaurant Website',
      category: 'web',
      description: 'Elegant website with online reservation system.',
      tags: ['WordPress', 'PHP', 'MySQL'],
      color: '#ef4444'
    },
    {
      id: 6,
      title: 'Travel Booking App',
      category: 'app',
      description: 'All-in-one travel planning and booking application.',
      tags: ['Flutter', 'GraphQL'],
      color: '#0ea5e9'
    }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="portfolio" className="section portfolio">
      <div className="container">
        <span className="section-label center">Our Work</span>
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle">
          Explore our portfolio of successful projects that showcase our 
          expertise and creativity across various industries.
        </p>

        <div className="portfolio-filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div 
                className="portfolio-image"
                style={{ background: `linear-gradient(135deg, ${project.color} 0%, ${project.color}99 100%)` }}
              >
                <div className="portfolio-overlay">
                  <button className="overlay-btn">
                    <Eye size={20} />
                  </button>
                  <button className="overlay-btn">
                    <ExternalLink size={20} />
                  </button>
                  <button className="overlay-btn">
                    <Github size={20} />
                  </button>
                </div>
                <div className="project-icon">{project.title.charAt(0)}</div>
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-description">{project.description}</p>
                <div className="portfolio-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio-more">
          <a href="#contact" className="btn btn-outline">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  )
}

export default Portfolio

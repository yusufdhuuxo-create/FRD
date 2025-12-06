import { 
  Monitor, 
  Palette, 
  Smartphone, 
  TrendingUp, 
  Code2, 
  Camera,
  ArrowRight
} from 'lucide-react'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: <Monitor size={32} />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
      features: ['Responsive Design', 'Fast Loading', 'SEO Optimized']
    },
    {
      icon: <Palette size={32} />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces that delight users and drive engagement with your digital products.',
      features: ['User Research', 'Wireframing', 'Prototyping']
    },
    {
      icon: <Smartphone size={32} />,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications that deliver seamless experiences on any device.',
      features: ['iOS & Android', 'Cross-Platform', 'App Store Ready']
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Digital Marketing',
      description: 'Strategic marketing solutions to increase your online presence and drive measurable business results.',
      features: ['SEO', 'Social Media', 'Analytics']
    },
    {
      icon: <Code2 size={32} />,
      title: 'Custom Software',
      description: 'Tailored software solutions designed to streamline your operations and solve complex business challenges.',
      features: ['Scalable', 'Secure', 'Maintainable']
    },
    {
      icon: <Camera size={32} />,
      title: 'Brand Identity',
      description: 'Comprehensive branding solutions including logo design, visual identity, and brand guidelines.',
      features: ['Logo Design', 'Brand Strategy', 'Style Guides']
    }
  ]

  return (
    <section id="services" className="section services">
      <div className="container">
        <span className="section-label center">Our Services</span>
        <h2 className="section-title">
          Solutions That Drive <span className="gradient-text">Success</span>
        </h2>
        <p className="section-subtitle">
          We offer a comprehensive range of digital services designed to help 
          your business grow and thrive in today's competitive landscape.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              <a href="#contact" className="service-link">
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <div className="cta-content">
            <h3>Ready to Start Your Project?</h3>
            <p>Let's discuss how we can help transform your business.</p>
          </div>
          <a href="#contact" className="btn btn-primary">
            Get Free Consultation <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Services

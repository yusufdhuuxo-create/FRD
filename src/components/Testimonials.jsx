import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import './Testimonials.css'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      content: 'Working with FRD was an absolute game-changer for our business. They delivered a stunning website that exceeded all our expectations. Their attention to detail and commitment to excellence is unmatched.',
      rating: 5,
      avatar: 'S'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Founder, GrowthLabs',
      content: 'The team at FRD truly understands what it takes to create a successful digital presence. Their strategic approach and creative execution helped us increase our conversions by 200%.',
      rating: 5,
      avatar: 'M'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Marketing Director, Innovate Co.',
      content: 'From the initial consultation to the final delivery, FRD demonstrated professionalism and expertise at every step. They transformed our outdated website into a modern, user-friendly platform.',
      rating: 5,
      avatar: 'E'
    },
    {
      id: 4,
      name: 'David Williams',
      role: 'Owner, Urban Eats Restaurant',
      content: 'The restaurant website they created for us is beautiful and functional. Online reservations have increased significantly, and our customers love the easy-to-navigate menu and booking system.',
      rating: 5,
      avatar: 'D'
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <span className="section-label center">Testimonials</span>
        <h2 className="section-title">
          What Our <span className="gradient-text">Clients Say</span>
        </h2>
        <p className="section-subtitle">
          Don't just take our word for it. Here's what our clients have to say 
          about their experience working with us.
        </p>

        <div className="testimonials-slider">
          <button className="slider-btn prev" onClick={prevTestimonial}>
            <ChevronLeft size={24} />
          </button>

          <div className="testimonials-track">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
                style={{
                  transform: `translateX(${(index - currentIndex) * 100}%)`,
                  opacity: index === currentIndex ? 1 : 0
                }}
              >
                <div className="quote-icon">
                  <Quote size={40} />
                </div>
                <p className="testimonial-content">{testimonial.content}</p>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.avatar}</div>
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.name}</h4>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="slider-btn next" onClick={nextTestimonial}>
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="slider-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

import { useEffect, useState, useRef } from 'react'
import { Users, Briefcase, Award, Coffee } from 'lucide-react'
import './Stats.css'

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const stats = [
    { icon: <Briefcase size={32} />, number: 150, suffix: '+', label: 'Projects Completed' },
    { icon: <Users size={32} />, number: 50, suffix: '+', label: 'Happy Clients' },
    { icon: <Award size={32} />, number: 15, suffix: '', label: 'Awards Won' },
    { icon: <Coffee size={32} />, number: 5000, suffix: '+', label: 'Cups of Coffee' }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats" ref={sectionRef}>
      <div className="stats-bg"></div>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">
                {isVisible ? (
                  <CountUp end={stat.number} duration={2000} />
                ) : (
                  0
                )}
                {stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const CountUp = ({ end, duration }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime
    let animationFrame

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = timestamp - startTime
      const percentage = Math.min(progress / duration, 1)
      
      setCount(Math.floor(end * percentage))

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return <>{count}</>
}

export default Stats

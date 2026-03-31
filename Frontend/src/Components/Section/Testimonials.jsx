import React, { useState, useEffect } from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Sarah McDonald",
      company: "Edinburgh Office Solutions",
      text: "Outstanding cleaning service! Our office in Edinburgh has never looked better. The team is professional, punctual, and uses eco-friendly products. Highly recommend for any business in Scotland.",
      rating: 5
    },
    {
      id: 2,
      name: "James Robertson",
      company: "Glasgow Residential Properties",
      text: "We used their move-in cleaning service for our Glasgow properties. The attention to detail was incredible - every corner was spotless. The team arrived on time and completed the job efficiently.",
      rating: 5
    },
    {
      id: 3,
      name: "Isabella Campbell",
      company: "Aberdeen Medical Center",
      text: "For our medical facility in Aberdeen, cleanliness is paramount. This cleaning service exceeds all our expectations with their thorough sanitization and professional approach. A trusted partner.",
      rating: 5
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [])

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i key={index} className={`ri-star-${index < rating ? 'fill' : 'line'}`}></i>
    ))
  }

  return (
    <section className="testimonials">
      <div className="testimonials_container">
        <div className="testimonials_header">
          <h6>Client Testimonials</h6>
          <h2>What Our Scottish Clients Say</h2>
          <p>Trusted by businesses and homeowners across Scotland for exceptional cleaning services</p>
        </div>

        <div className="testimonials_slider">
          <div className="slider_wrapper" style={{
            transform: `translateX(calc(-${currentSlide} * 100%))`
          }}>
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial_card ${index === currentSlide ? 'active' : ''}`}
              >
                <div className="testimonial_content">
                  <div className="rating">
                    {renderStars(testimonial.rating)}
                  </div>
                  <p className="testimonial_text">"{testimonial.text}"</p>
                  <div className="testimonial_author">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="slider_controls">
            <button className="slider_btn prev" onClick={prevSlide}>
              <i className="ri-arrow-left-line"></i>
            </button>
            <div className="slider_dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                ></button>
              ))}
            </div>
            <button className="slider_btn next" onClick={nextSlide}>
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
import React from 'react'
import './About.css'

const About = () => {
  const values = [
    {
      icon: 'ri-shield-check-line',
      title: 'Quality Assurance',
      description: 'We guarantee the highest standards in every cleaning task with rigorous quality checks.'
    },
    {
      icon: 'ri-earth-line',
      title: 'Eco-Friendly',
      description: 'Using sustainable and environmentally responsible cleaning products and practices.'
    },
    {
      icon: 'ri-team-line',
      title: 'Expert Team',
      description: 'Trained professionals committed to excellence in every aspect of cleaning services.'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: 'Customer First',
      description: 'Your satisfaction is our priority with responsive support and custom solutions.'
    }
  ]

  return (
    <div className="about_page">
      {/* Hero Section */}
      <section className="about_hero">
        <div className="about_hero_content">
          <span className="hero_label">About Us</span>
          <h1>Creating Cleaner, Healthier Spaces Across Scotland</h1>
          <p>For over a decade, we've been the trusted partner for professional cleaning services. Our commitment to excellence and customer satisfaction sets us apart.</p>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="company_story">
        <div className="story_wrapper">
          <div className="story_text">
            <h2>Our Story</h2>
            <p>Founded in 2012, our company started with a simple mission: to provide exceptional cleaning services to homes and businesses across Scotland. What began as a small team of passionate professionals has grown into a trusted name in the industry, serving over 10,000 satisfied customers.</p>
            <p>We've maintained partnerships with leading corporations, healthcare facilities, educational institutions, and hospitality establishments. Our commitment to excellence, reliability, and sustainability has earned us recognition throughout Scotland.</p>
            <p>Over the past decade, we've invested in the latest cleaning technologies, trained our team to the highest standards, and implemented eco-friendly practices across all operations. Today, we handle over 500 cleaning projects monthly, maintaining a 100% customer satisfaction rate.</p>
            <p>Our success is built on a foundation of trust, integrity, and an unwavering commitment to creating healthier, cleaner environments for our clients. We believe that exceptional cleaning service goes beyond just removing dirt—it's about improving lives and supporting the communities we serve.</p>
            <div className="story_stats">
              <div className="stat">
                <h3>10,000+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat">
                <h3>500+</h3>
                <p>Monthly Projects</p>
              </div>
              <div className="stat">
                <h3>100%</h3>
                <p>Satisfaction Rate</p>
              </div>
            </div>
          </div>
          <div className="story_images">
            <div className="image_placeholder">
              <img src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=600&fit=crop" alt="Our office" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {/* <section className="gallery_section">
        <div className="gallery_wrapper">
          <div className="section_header">
            <h2>Our Team in Action</h2>
            <p>See our skilled professionals delivering excellence on every project</p>
          </div>
          <div className="gallery_grid">
            <div className="gallery_item">
              <img src="https://images.unsplash.com/photo-1584411217516-cd4628902589?w=500&h=500&fit=crop" alt="Professional cleaning service" />
              <div className="gallery_overlay">
                <p>Professional Excellence</p>
              </div>
            </div>
            <div className="gallery_item">
              <img src="https://images.unsplash.com/photo-1557804506-669714153612?w=500&h=500&fit=crop" alt="Detailed cleaning work" />
              <div className="gallery_overlay">
                <p>Attention to Detail</p>
              </div>
            </div>
            <div className="gallery_item">
              <img src="https://images.unsplash.com/photo-1527443224154-c139982e3e98?w=500&h=500&fit=crop" alt="Team collaboration" />
              <div className="gallery_overlay">
                <p>Team Collaboration</p>
              </div>
            </div>
            <div className="gallery_item">
              <img src="https://images.unsplash.com/photo-1563207153-f403bf289096?w=500&h=500&fit=crop" alt="Modern equipment" />
              <div className="gallery_overlay">
                <p>Advanced Equipment</p>
              </div>
            </div>
            <div className="gallery_item">
              <img src="https://images.unsplash.com/photo-1584881518742-63b7e95c72b3?w=500&h=500&fit=crop" alt="Office cleaning service" />
              <div className="gallery_overlay">
                <p>Corporate Spaces</p>
              </div>
            </div>
            <div className="gallery_item">
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop" alt="Quality assurance check" />
              <div className="gallery_overlay">
                <p>Quality Assurance</p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Mission Section */}
      <section className="mission_section">
        <div className="mission_wrapper">
          <div className="mission_content">
            <h2>Our Mission & Vision</h2>
            <div className="mission_cards">
              <div className="mission_card">
                <div className="mission_icon">
                  <i className="ri-focus-line"></i>
                </div>
                <h3>Our Mission</h3>
                <p>To deliver superior cleaning services that exceed customer expectations while maintaining the highest standards of professionalism, integrity, and environmental responsibility.</p>
              </div>
              <div className="mission_card">
                <div className="mission_icon">
                  <i className="ri-star-line"></i>
                </div>
                <h3>Our Vision</h3>
                <p>To be Scotland's leading cleaning service provider, recognized for innovation, reliability, and creating the healthiest environments for our clients.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values_section">
        <div className="values_wrapper">
          <div className="section_header">
            <h2>Our Core Values</h2>
            <p>These principles guide everything we do</p>
          </div>
          <div className="values_grid">
            {values.map((value) => (
              <div key={value.title} className="value_card">
                <div className="value_icon">
                  <i className={value.icon}></i>
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about_cta">
        <div className="cta_content">
          <h2>Ready to Experience Excellence?</h2>
          <p>Join thousands of satisfied customers across Scotland</p>
          <button className="cta_button">Get Your Free Quote Today</button>
        </div>
      </section>
    </div>
  )
}

export default About

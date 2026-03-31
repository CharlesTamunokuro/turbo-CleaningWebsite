import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormData({ firstName: '', lastName: '', email: '', message: '' })
  }

  const serviceAreas = [
    'Edinburgh', 'Glasgow', 'Aberdeen', 'Dundee', 'Perth',
    'Stirling', 'Fife', 'Lothian', 'Borders', 'Dumfries & Galloway',
    'Ayrshire', 'Lanarkshire', 'Renfrewshire', 'Argyll & Bute', 'Highlands'
  ]

  return (
    <div className="contact_page">
      {/* Main Contact Section */}
      <section className="contact_main">
        <div className="contact_container">
          {/* Left Side - Contact Info */}
          <div className="contact_left">
            <div className="contact_header">
              <h1>
                Get in <span className="dash_line">—</span><br />
                touch with us
              </h1>
            </div>
            
            <p className="contact_description">
              We're here to help! Whether you have a question about our services, need assistance with your account, or want to provide feedback, our team is ready to assist you.
            </p>

            <div className="contact_details">
              <div className="detail_item">
                <span className="detail_label">Email:</span>
                <p>hello@finpro.com</p>
              </div>

              <div className="detail_item">
                <span className="detail_label">Phone:</span>
                <p>+1 234 567 78</p>
              </div>

              <p className="availability">Available Monday to Friday, 9 AM - 6 PM GMT</p>
            </div>

            <button className="live_chat_btn">
              <span>Live Chat</span>
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>

          {/* Right Side - Contact Form */}
          <div className="contact_right">
            <form className="contact_form" onSubmit={handleSubmit}>
              <div className="form_row">
                <div className="form_group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter your first name..."
                    required
                  />
                </div>
                <div className="form_group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter your last name..."
                    required
                  />
                </div>
              </div>

              <div className="form_group full_width">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address..."
                  required
                />
              </div>

              <div className="form_group full_width">
                <label htmlFor="message">How can we help you?</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Enter your message..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="send_message_btn">
                <span>Send Message</span>
                <i className="ri-arrow-right-line"></i>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {submitted && (
        <div className="success_modal_overlay">
          <div className="success_modal">
            <div className="modal_icon">
              <i className="ri-check-circle-line"></i>
            </div>
            <h2>Thank You!</h2>
            <p>We have received your email and will respond shortly.</p>
            <button
              className="modal_close_btn"
              onClick={() => setSubmitted(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Service Areas Small Section */}
      <section className="service_areas_small">
        <div className="service_areas_wrapper">
          <h2>Our Service Areas</h2>
          <div className="areas_grid_small">
            {serviceAreas.slice(0, 6).map((area, index) => (
              <div key={index} className="area_badge">
                <i className="ri-map-pin-2-line"></i>
                <span>{area}</span>
              </div>
            ))}
          </div>
          <p className="view_all">And 9 more areas across Scotland</p>
        </div>
      </section>
    </div>
  )
}

export default Contact

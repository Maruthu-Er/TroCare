import React from 'react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaGlobe, FaFacebook } from "react-icons/fa";
import Rocket from '../../images/Rocket.svg'

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container">

        {/* Main Hero Content */}
        <div className="row align-items-center hero-content">
          {/* Left Content */}
          <div className="col-lg-6 col-md-12">
             <div className="col-12">
            <div className="trusted-brands">
              <span className="trusted-icon"><img src={Rocket} alt="" /></span>
              <span className="trusted-text">Trusted by 300+ Brands</span>
            </div>
          </div>
            <div className="hero-text">
              <h1 className="hero-title">
                Smart AI Assistants to Boost Conversions on{' '}
                <span className="text-primary">Your Website</span>
              </h1>
              <p className="hero-description">
                Provide real-time, intelligent interactions with Agentic AI. Capture prospects, qualify leads, and handle queries around the clock—directly on your website. Effortlessly automate sales, support, and marketing with human-like precision.
              </p>
              <button className="btn btn-primary hero-cta">Book a demo</button>
            </div>
          </div>

          {/* Right Content - Chat Mockup */}
          <div className="col-lg-6 col-md-12">
            <div className="chat-mockup">
              <div className="phone-container">
                <div className="chat-interface">
                  {/* Chat Header */}
                  <div className="chat-header">
                    <div className="agent-info">
                      <div className="agent-avatar">
                        <img 
                          src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2" 
                          alt="AI Agent" 
                          className="avatar-img"
                        />
                      </div>
                      <div className="agent-details">
                        <div className="agent-name">TroCare</div>
                        <div className="agent-status">Online</div>
                      </div>
                    </div>
                  </div>

                  {/* Chat Messages */}
                  <div className="chat-messages">
                    <div className="message agent-message">
                      <p>Hi! It's your birthday, and we have something special for you!</p>
                    </div>
                    <div className="message agent-message">
                      <p>Congratulations! You've unlocked 20% off on your next purchase!</p>
                    </div>
                    <div className="promo-code">
                      <span>BIRTHDAY20</span>
                    </div>
                  </div>
                </div>

                {/* Platform Icons */}
                <div className="platform-icons">
                  <div className="platform-item whatsapp">
                    <div className="platform-icon whatsapp-icon">
                      <i className="fab fa-whatsapp"><FaWhatsapp /></i>
                    </div>
                    <span>WhatsApp</span>
                  </div>
                  <div className="platform-item facebook">
                    <div className="platform-icon facebook-icon">
                      <i className="fab fa-facebook"><FaFacebookF /></i>
                    </div>
                    <span>Facebook</span>
                  </div>
                  <div className="platform-item instagram">
                    <div className="platform-icon instagram-icon">
                      <i className="fab fa-instagram"><FaInstagram /></i>
                    </div>
                    <span>Instagram</span>
                  </div>
                  <div className="platform-item website">
                    <div className="platform-icon website-icon">
                      <i className="fas fa-globe"><FaGlobe /></i>
                    </div>
                    <span>Website</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
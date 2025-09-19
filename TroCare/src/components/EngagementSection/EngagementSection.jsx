import React from 'react';
import Mobile from '../../images/mobile_img.png'

function EngagementSection() {
  return (
    <section className="engagement-section">
      <div className="container">
        <div className="row align-items-center min-vh-70">
          {/* Left Content */}
          <div className="col-lg-6 col-md-12">
            <div className="content-wrapper">
              <h1 className="main-heading">
                Instant Engagement,<br/> Cost-Effective Marketing
              </h1>
              <p className="description">
                Integrate Agentic AI into your website to instantly engage visitors, capture leads, and showcase offers—no manual effort required. Lower bounce rates and cut ad spend with personalized, timely conversations that drive conversions.
              </p>
              <button className="demo-btn1">
                Book a Demo
              </button>
            </div>
          </div>
          
          {/* Right Image Container */}
          <div className="col-lg-6 col-md-12">
            <div className="image-container">
              <img 
                src={Mobile}
                alt="Mobile chat interface" 
                className="main-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EngagementSection;
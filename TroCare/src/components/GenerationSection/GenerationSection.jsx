import React from 'react';
import Gen from '../../images/generation.png'

function GenerationSection() {
  return (
    <div className="App">
      {/* Lead Generation Section */}
      <section className="lead-generation-section py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            {/* Left Side - Only Image */}
            <div className="col-lg-6 col-md-12 order-2 order-lg-1 img-container">
              <img src={Gen} alt="Lead Generation" />
            </div> 
            {/* Right Side - Content with Image */}
            <div className="col-lg-6 col-md-12 order-1 order-lg-2">
              <div className="content-container">
                <h2 className="main-heading">Higher Conversions, Accelerated Sales</h2>
                <p className="description">
                  Transform website traffic into qualified leads with Agentic AI-driven chatbots that handle objections, answer queries, and guide prospects smoothly through the buying journey—boosting sales velocity and revenue.
                </p>
                <button className="demo-button">Book a Demo</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default GenerationSection;
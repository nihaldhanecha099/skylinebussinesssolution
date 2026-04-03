import React from 'react';
import { Helmet } from "react-helmet";
import { FaPalette, FaBezierCurve, FaLayerGroup, FaBullhorn, FaDraftingCompass } from 'react-icons/fa';
import "./GraphicDesign.css";

const GraphicDesign = () => {
  return (
    <main className="service-page">
      <Helmet>
        {/* ✅ TITLE */}
        <title>Graphic Design & Branding Services | Skyline Bussiness Solutions</title>

        {/* ✅ META */}
        <meta 
          name="description" 
          content="Professional graphic design and branding services by Skyline Bussiness Solutions. Logo design, UI/UX graphics, and marketing creatives that boost your brand identity." 
        />

        {/* ✅ CANONICAL */}
        <link rel="canonical" href="https://skylinebussinesssolutions.com/graphic-design" />

        {/* ✅ OPEN GRAPH */}
        <meta property="og:title" content="Graphic Design Services | Skyline Bussiness Solutions" />
        <meta property="og:description" content="Logo design, branding, UI/UX graphics, and social media creatives." />
        <meta property="og:url" content="https://skylinebussinesssolutions.com/graphic-design" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* HERO */}
      <header className="service-hero">
        <div className="service-hero-content">
          <span className="service-badge">VISUAL ARCHITECTURE</span>

          <h1 className="service-display">
            Creative <br />
            <span className="accent-text">Graphic Design</span>
          </h1>

          <p className="service-intro">
            At <strong>Skyline Bussiness Solutions</strong>, we transform your brand into 
            <strong> high-impact visuals</strong> that capture attention and build recognition.
          </p>
        </div>
      </header>

      <div className="service-container">
        
        {/* STRATEGY */}
        <section className="strategy-section">

          <div className="strategy-card">
            <div className="strat-icon"><FaBezierCurve /></div>
            <h3>Vector Precision</h3>
            <p>Scalable designs that look perfect across all devices and formats.</p>
          </div>

          <div className="strategy-card">
            <div className="strat-icon"><FaPalette /></div>
            <h3>Color Psychology</h3>
            <p>We use proven color theory to influence user emotions and decisions.</p>
          </div>

          <div className="strategy-card">
            <div className="strat-icon"><FaLayerGroup /></div>
            <h3>Visual Hierarchy</h3>
            <p>Designs structured to guide attention toward key actions.</p>
          </div>

        </section>

        {/* SERVICES */}
        <section className="capabilities-grid">

          <div className="glass-card">
            <FaDraftingCompass className="card-icon" />
            <h3>Brand Identity</h3>
            <p>Logos, typography, and complete brand guidelines.</p>
          </div>

          <div className="glass-card">
            <FaBullhorn className="card-icon" />
            <h3>Marketing Creatives</h3>
            <p>Social media posts, banners, and ads that convert.</p>
          </div>

          <div className="glass-card">
            <FaLayerGroup className="card-icon" />
            <h3>UI/UX Graphics</h3>
            <p>Icons and visuals that enhance usability and design quality.</p>
          </div>

        </section>

        {/* WORKFLOW */}
        <section className="workflow-section">
          <div className="section-header">
            <h2>Our Design Process</h2>
            <div className="line"></div>
          </div>

          <div className="workflow-steps">

            <div className="step">
              <span>01</span>
              <h4>Concept</h4>
              <p>Understanding your goals and creating design directions.</p>
            </div>

            <div className="step">
              <span>02</span>
              <h4>Refine</h4>
              <p>Turning ideas into polished, high-quality visuals.</p>
            </div>

            <div className="step">
              <span>03</span>
              <h4>Deliver</h4>
              <p>Providing ready-to-use files for web and print.</p>
            </div>

          </div>
        </section>

      </div>

      {/* ✅ SCHEMA */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Graphic Design & Branding Services",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Bussiness Solutions",
            "url": "https://skylinebussinesssolutions.com"
          },
          "areaServed": "Worldwide",
          "description": "Logo design, branding, marketing creatives, and UI/UX design services."
        })}
      </script>
    </main>
  );
};

export default GraphicDesign;
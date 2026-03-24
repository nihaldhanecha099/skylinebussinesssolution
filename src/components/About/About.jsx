import React from 'react';
import { Helmet } from "react-helmet";
import './About.css';

const About = () => {
  return (
    <main className="about-page">

      {/* ✅ SEO META TAGS */}
      <Helmet>
        <title>About Skyline Bussiness Solutions | Web Development & Digital Marketing Company</title>

        <meta 
          name="description" 
          content="Learn about Skyline Bussiness Solutions - a leading web development, SEO, and digital marketing company helping businesses grow with innovative technology solutions." 
        />

        <meta 
          name="keywords" 
          content="Skyline Bussiness Solutions, web development company, SEO services, digital marketing agency, app development, India IT company" 
        />

        <link rel="canonical" href="https://yourdomain.com/about" />
      </Helmet>

      {/* HEADER */}
      <header className="about-header">
        <h1>About Skyline Bussiness Solutions</h1>
        <p>Where innovation meets dedication and creativity converges with technology.</p>
      </header>

      {/* JOURNEY */}
      <section className="about-section">
        <h2>Our Journey</h2>
        <p>
          Skyline Bussiness Solutions was founded with a vision to bridge the gap between businesses and the rapidly evolving digital landscape.
          Our team of experts in web development, digital marketing, and creative design works together to deliver powerful and scalable solutions.
        </p>
        <p>
          We believe every business is unique, which is why we provide customized solutions based on research, innovation, and modern technology trends.
        </p>
      </section>

      {/* MISSION */}
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to empower businesses through innovative web development, SEO strategies, and digital marketing solutions.
          We help brands grow, increase visibility, and achieve long-term success in the digital world.
        </p>
      </section>

      {/* SERVICES */}
      <section className="about-section">
        <h2>Our Services</h2>
        <ul>
          <li><strong>App Software Development:</strong> Custom applications for business growth.</li>
          <li><strong>Digital Marketing:</strong> SEO, social media, and online branding.</li>
          <li><strong>Content Writing:</strong> SEO-friendly and engaging content.</li>
          <li><strong>Creative Design:</strong> Graphics, branding, and visual storytelling.</li>
          <li><strong>Performance Marketing:</strong> Data-driven campaigns for ROI growth.</li>
        </ul>
      </section>

      {/* VALUES */}
      <section className="about-section">
        <h2>Our Core Values</h2>
        <ul>
          <li><strong>Integrity:</strong> Transparent and honest work.</li>
          <li><strong>Innovation:</strong> Modern solutions using latest technologies.</li>
          <li><strong>Collaboration:</strong> Strong teamwork and partnerships.</li>
          <li><strong>Excellence:</strong> High-quality results every time.</li>
          <li><strong>Customer Focus:</strong> Delivering real business value.</li>
        </ul>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-section">
        <h2>Why Choose Skyline Bussiness Solutions</h2>
        <p>
          We combine technical expertise, creative thinking, and strategic planning to deliver impactful results.
          Whether you are a startup or an enterprise, we help you grow faster in the digital space.
        </p>
      </section>

      {/* FUTURE */}
      <section className="about-section">
        <h2>Future Vision</h2>
        <p>
          Our goal is to become a leading global IT and digital marketing company by continuously innovating and delivering excellence.
        </p>
      </section>

      {/* ✅ STRUCTURED DATA (VERY IMPORTANT) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Skyline Bussiness Solutions",
          "url": "https://yourdomain.com",
          "logo": "https://yourdomain.com/logo.png",
          "description": "Skyline Bussiness Solutions provides web development, SEO, and digital marketing services.",
          "sameAs": [
            "https://facebook.com/",
            "https://www.instagram.com/skylinebussinesssolutions?igsh=MWwzNHFvMGI3Z2ptZA%3D%3D&utm_source=qr",
            "https://linkedin.com/"
          ]
        })}
      </script>

    </main>
  );
};

export default About;
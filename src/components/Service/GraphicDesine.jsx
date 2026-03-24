import React from 'react';
import { Helmet } from "react-helmet";
import "./GraphicDesign.css";

const GraphicDesign = () => {
  return (
    <main className="graphic-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Graphic Design Services | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Professional graphic design services including logo design, branding, social media creatives, and marketing graphics by Skyline Bussiness Solution." 
        />

        <meta 
          name="keywords" 
          content="graphic design services, logo design, branding, social media design, marketing creatives, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/graphic-design" />

        {/* Open Graph */}
        <meta property="og:title" content="Graphic Design Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Creative and professional graphic design services for your business growth." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/graphic-design" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Graphic Design Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="High-quality logo, branding, and marketing creatives for your business." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Creative Graphic Design Services</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we create visually
          powerful graphic designs that help businesses communicate their
          brand message clearly and professionally.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Graphic Design Solutions</h2>

        <ul>
          <li>Logo Design & Brand Identity</li>
          <li>Social Media Post Design</li>
          <li>Business Cards & Stationery</li>
          <li>Marketing Banners & Posters</li>
          <li>Website & UI Graphics</li>
          <li>Advertising Creatives</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Design That Supports Your Marketing</h2>

        <p>
          Our designs are strategically created to support your digital marketing
          campaigns. We ensure every visual reflects your brand identity and
          improves customer engagement.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Modern and creative design concepts</li>
          <li>Custom designs tailored to your brand</li>
          <li>High-quality and professional visuals</li>
          <li>Fast delivery and reliable support</li>
          <li>Designs optimized for marketing</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Build a Strong Visual Brand</h2>

        <p>
          A strong visual identity makes your business memorable. Our graphic
          design services help you create impactful visuals that attract and
          retain customers.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Graphic Design Services",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Bussiness Solution",
            "url": "https://yourdomain.com"
          },
          "areaServed": "Worldwide",
          "description": "Graphic design services including logo design, branding, social media creatives, and marketing graphics."
        })}
      </script>

    </main>
  );
};

export default GraphicDesign;
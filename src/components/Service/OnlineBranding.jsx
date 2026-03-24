import React from 'react';
import { Helmet } from "react-helmet";
import "./OnlineBranding.css";

const OnlineBranding = () => {
  return (
    <main className="branding-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Online Branding Services | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Build a strong digital identity with Skyline Bussiness Solution. We offer brand strategy, social media branding, and reputation management services." 
        />

        <meta 
          name="keywords" 
          content="online branding, brand identity, social media branding, digital branding, reputation management, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/online-branding" />

        {/* Open Graph */}
        <meta property="og:title" content="Online Branding Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Create a powerful online brand identity and grow your business digitally." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/online-branding" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Online Branding Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="Professional branding services to build trust and grow your online presence." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Online Branding Services</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we help businesses build
          a powerful online brand that stands out in the digital world.
          Online branding is more than just a logo — it is about creating
          a strong identity, building trust, and maintaining a consistent
          digital presence.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Online Branding Services</h2>

        <ul>
          <li>Brand Identity Development</li>
          <li>Social Media Branding</li>
          <li>Visual Brand Design</li>
          <li>Brand Strategy & Positioning</li>
          <li>Website Brand Consistency</li>
          <li>Digital Reputation Management</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Build a Strong Digital Identity</h2>

        <p>
          We create branding strategies that reflect your business values
          and connect with your audience. Our focus is on consistent
          messaging, storytelling, and visual identity to make your brand
          memorable.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Creative and modern branding strategies</li>
          <li>Consistent brand identity across platforms</li>
          <li>Professional design and marketing support</li>
          <li>Brand-focused digital marketing approach</li>
          <li>Long-term brand growth strategy</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Strengthen Your Online Presence</h2>

        <p>
          A strong online brand helps your business attract more customers,
          build credibility, and stay ahead of competitors. We help you
          create a professional and impactful digital identity.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Online Branding Services",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Bussiness Solution",
            "url": "https://yourdomain.com"
          },
          "areaServed": "Worldwide",
          "description": "Online branding services including brand identity, social media branding, and reputation management."
        })}
      </script>

    </main>
  );
};

export default OnlineBranding;
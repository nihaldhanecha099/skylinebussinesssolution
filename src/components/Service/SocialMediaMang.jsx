import React from 'react';
import { Helmet } from "react-helmet";
import "./SocialMediaMang.css"; // ✅ fixed name

const SocialMediaManagement = () => {
  return (
    <main className="social-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Social Media Management Services | Skyline Business Solutions</title>

        <meta 
          name="description" 
          content="Professional social media management services including content creation, account management, and social media advertising to grow your brand." 
        />

        <meta 
          name="keywords" 
          content="social media management, instagram marketing, facebook marketing, social media advertising, content creation, Skyline Business Solutions" 
        />

        <link rel="canonical" href="https://yourdomain.com/social-media-management" />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Social Media Management</h1>

        <p>
          At <strong>Skyline Business Solutions</strong>, we help businesses
          grow their online presence through strategic social media
          management. Our team creates engaging content, manages your
          platforms, and builds strong connections with your audience.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Social Media Services</h2>

        <ul>
          <li>Social Media Strategy & Planning</li>
          <li>Content Creation & Post Design</li>
          <li>Account Management</li>
          <li>Audience Engagement & Community Management</li>
          <li>Social Media Advertising</li>
          <li>Performance Analysis & Reporting</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Build a Strong Social Presence</h2>

        <p>
          Platforms like Instagram, Facebook, LinkedIn, and Twitter are
          powerful tools for brand growth. We create targeted strategies
          that help you reach the right audience and increase engagement.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Business Solutions?</h2>

        <ul>
          <li>Creative and engaging content strategies</li>
          <li>Consistent brand presence across platforms</li>
          <li>Professional graphic and video content</li>
          <li>Data-driven marketing strategies</li>
          <li>Improved audience reach and engagement</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Grow Your Brand with Social Media</h2>

        <p>
          Effective social media management builds trust, increases
          visibility, and attracts customers. We help you turn social
          platforms into powerful marketing tools.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Social Media Management Services",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Business Solutions",
            "url": "https://yourdomain.com"
          },
          "areaServed": "Worldwide",
          "description": "Social media management services including content creation, account management, and advertising."
        })}
      </script>

    </main>
  );
};

export default SocialMediaManagement;
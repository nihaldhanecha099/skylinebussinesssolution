import React from 'react';
import { Helmet } from "react-helmet";
import "./InfluencerMarketing.css";

const InfluencerMarketing = () => {
  return (
    <main className="influencer-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Influencer Marketing Services | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Boost your brand with influencer marketing services. Skyline Bussiness Solution connects you with top Instagram & YouTube influencers to increase reach, engagement, and sales." 
        />

        <meta 
          name="keywords" 
          content="influencer marketing, Instagram influencers, YouTube influencers, brand promotion, social media marketing, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/influencer-marketing" />

        {/* Open Graph */}
        <meta property="og:title" content="Influencer Marketing Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Grow your brand with powerful influencer marketing strategies and campaigns." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/influencer-marketing" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Influencer Marketing Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="Connect with top influencers and boost your brand visibility and engagement." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Influencer Marketing Services</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we help brands grow
          their online presence through strategic influencer marketing.
          By collaborating with trusted influencers and content creators,
          we connect your brand with the right audience and build authentic
          relationships that drive engagement and sales.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Influencer Marketing Services</h2>

        <ul>
          <li>Influencer Research & Outreach</li>
          <li>Campaign Strategy & Planning</li>
          <li>Instagram & YouTube Influencer Campaigns</li>
          <li>Product Promotion & Brand Awareness</li>
          <li>Content Collaboration with Creators</li>
          <li>Campaign Performance Tracking</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Data-Driven Influencer Strategy</h2>

        <p>
          We analyze audience demographics, engagement rates, and influencer
          credibility to ensure your brand partners with creators who truly
          influence your target market. Our campaigns focus on authentic
          storytelling and meaningful engagement.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Access to a wide network of influencers</li>
          <li>Strategic campaign planning</li>
          <li>Transparent performance tracking</li>
          <li>Creative content collaboration</li>
          <li>Better brand visibility and audience reach</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Grow Your Brand with Influencers</h2>

        <p>
          Influencer marketing is one of the most powerful ways to build
          trust with modern consumers. Skyline Bussiness Solution helps
          businesses create impactful influencer campaigns that increase
          brand awareness, engagement, and conversions.
        </p>
      </section>

      {/* ✅ SCHEMA MARKUP */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Influencer Marketing Services",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Bussiness Solution",
            "url": "https://yourdomain.com"
          },
          "areaServed": "Worldwide",
          "description": "Influencer marketing services including Instagram and YouTube campaigns, brand promotions, and content collaborations."
        })}
      </script>

    </main>
  );
};

export default InfluencerMarketing;
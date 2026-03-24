import React from 'react';
import { Helmet } from "react-helmet";
import "./PerfomanceMarketing.css";

const PerfomanceMarketing = () => {
  return (
    <main className="performance-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Performance Marketing Services in India | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Skyline Bussiness Solution offers performance marketing services in India including Google Ads, PPC, social media advertising, and conversion optimization to grow your business." 
        />

        <meta 
          name="keywords" 
          content="performance marketing services India, Google Ads agency, PPC services, social media ads, conversion optimization, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/performance-marketing" />

        {/* Open Graph */}
        <meta property="og:title" content="Performance Marketing Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Drive more leads and sales with data-driven performance marketing strategies." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/performance-marketing" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Performance Marketing Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="Maximize ROI with expert PPC, Google Ads, and social media campaigns." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Performance Marketing Services in India</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we specialize in
          performance marketing strategies focused on measurable results.
          Our goal is to help businesses generate high-quality leads,
          increase conversions, and maximize ROI through data-driven
          digital advertising.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Performance Marketing Services</h2>

        <ul>
          <li>Google Ads Campaign Management</li>
          <li>Pay-Per-Click (PPC) Advertising</li>
          <li>Social Media Advertising (Facebook & Instagram Ads)</li>
          <li>Conversion Rate Optimization (CRO)</li>
          <li>Retargeting & Remarketing Campaigns</li>
          <li>Campaign Analytics & Reporting</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Data-Driven Marketing Strategy</h2>

        <p>
          Our experts analyze audience behavior, keyword performance,
          and campaign data to optimize advertising strategies.
          This ensures every campaign is highly targeted, cost-effective,
          and designed to deliver measurable business growth.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Results-driven marketing campaigns</li>
          <li>Advanced audience targeting strategies</li>
          <li>Transparent reporting and analytics</li>
          <li>Budget-friendly advertising solutions</li>
          <li>Continuous campaign optimization</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Grow Faster with Performance Marketing</h2>

        <p>
          Performance marketing allows you to track every click, lead,
          and conversion. Skyline Bussiness Solution helps you run
          powerful campaigns that deliver real results and accelerate
          your business growth.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Performance Marketing Services",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Bussiness Solution",
            "url": "https://yourdomain.com"
          },
          "areaServed": "India",
          "description": "Performance marketing services including Google Ads, PPC, social media advertising, and conversion optimization."
        })}
      </script>

    </main>
  );
};

export default PerfomanceMarketing;
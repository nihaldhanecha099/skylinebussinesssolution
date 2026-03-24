import React from 'react';
import { Helmet } from "react-helmet";
import "./Seo.css";

const SEO = () => {
  return (
    <main className="seo-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>SEO Services in India | #1 SEO Company | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Skyline Bussiness Solution offers professional SEO services in India including on-page SEO, technical SEO, keyword research, and link building to improve your Google rankings and traffic." 
        />

        <meta 
          name="keywords" 
          content="SEO services India, SEO company India, search engine optimization, on page SEO, technical SEO, link building, Google ranking, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/seo-services" />

        {/* Open Graph */}
        <meta property="og:title" content="SEO Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Improve your Google ranking and grow your business with expert SEO services." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/seo-services" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SEO Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="Drive organic traffic and rank higher on Google with our SEO strategies." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>SEO Services in India</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we provide result-driven
          SEO services that help your website rank higher on Google.
          Our strategies are focused on increasing organic traffic,
          improving search visibility, and generating quality leads
          for your business.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our SEO Services</h2>

        <ul>
          <li>Keyword Research & Strategy</li>
          <li>On-Page SEO Optimization</li>
          <li>Technical SEO Improvements</li>
          <li>Off-Page SEO & Link Building</li>
          <li>Local SEO Optimization (Google My Business)</li>
          <li>SEO Analytics & Performance Tracking</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Advanced SEO Strategy</h2>

        <p>
          We analyze your website structure, competitors, and target keywords
          to build a powerful SEO strategy. Our focus is on content optimization,
          technical improvements, and high-quality backlinks to ensure long-term
          growth and better rankings.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Result-oriented SEO strategies</li>
          <li>Latest Google algorithm techniques</li>
          <li>In-depth keyword research</li>
          <li>Transparent reporting & insights</li>
          <li>Long-term organic growth</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Grow Your Business with SEO</h2>

        <p>
          SEO is one of the most powerful digital marketing strategies.
          Skyline Bussiness Solution helps you build strong online visibility,
          attract more customers, and achieve sustainable business growth.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "SEO Services",
            "provider": {
              "@type": "Organization",
              "name": "Skyline Bussiness Solution",
              "url": "https://yourdomain.com"
            },
            "areaServed": "India",
            "description": "SEO services including on-page SEO, technical SEO, keyword research, and link building."
          }),
        }}
      />

    </main>
  );
};

export default SEO;
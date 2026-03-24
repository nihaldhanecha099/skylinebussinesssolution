import React from 'react';
import { Helmet } from "react-helmet";
import "./ContentWriting.css";

const ContentWriting = () => {
  return (
    <main className="content-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>SEO Content Writing Services | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Skyline Bussiness Solution provides professional SEO content writing services including blogs, website content, product descriptions, and marketing articles to boost your Google rankings." 
        />

        <meta 
          name="keywords" 
          content="SEO content writing, blog writing services, website content writing, SEO articles, content marketing, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/content-writing" />

        {/* Open Graph */}
        <meta property="og:title" content="SEO Content Writing Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Boost your rankings with expert SEO content writing services from Skyline Bussiness Solution." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/content-writing" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SEO Content Writing Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="Professional SEO content writing services to grow your business online." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>SEO Content Writing Services</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we provide professional
          SEO content writing services designed to improve your website’s
          visibility on search engines and attract the right audience. Our
          content is not only engaging but also optimized with the right
          keywords, structure, and strategy to help your business rank higher
          on Google.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Content Writing Services</h2>

        <ul>
          <li>Website Content Writing</li>
          <li>SEO Blog Writing</li>
          <li>Product & Service Descriptions</li>
          <li>Landing Page Content</li>
          <li>Social Media Content</li>
          <li>Business & Marketing Articles</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>SEO-Focused Content Strategy</h2>

        <p>
          Our SEO experts research high-performing keywords and create
          optimized content that aligns with your business goals. We focus on
          proper keyword placement, meta optimization, readability, and
          user intent to ensure your content performs well in search results.
        </p>
      </section>

      {/* WHY CHOOSE US */}
      <section>
        <h2>Why Choose Our Content Writing?</h2>

        <ul>
          <li>SEO-optimized and keyword-rich content</li>
          <li>Unique and plagiarism-free writing</li>
          <li>Engaging and user-friendly content</li>
          <li>Content tailored for your target audience</li>
          <li>Improved search engine rankings</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Grow Your Online Presence</h2>

        <p>
          Quality content is the backbone of successful digital marketing.
          With our SEO content writing services, your business can attract
          more visitors, generate leads, and build strong online authority.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "SEO Content Writing",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Bussiness Solution",
            "url": "https://yourdomain.com"
          },
          "areaServed": "Worldwide",
          "description": "Professional SEO content writing services including blogs, website content, product descriptions, and marketing articles."
        })}
      </script>

    </main>
  );
};

export default ContentWriting;
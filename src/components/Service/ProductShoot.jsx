import React from 'react';
import { Helmet } from "react-helmet";
import "./ProductShoot.css";

const ProductShoot = () => {
  return (
    <main className="product-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Product Photography Services in India | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Skyline Bussiness Solution offers professional product photography services in India for e-commerce, social media, and advertising. High-quality visuals that boost sales and conversions." 
        />

        <meta 
          name="keywords" 
          content="product photography India, ecommerce photography, product shoot services, product video shoot, advertising photography, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/product-photography" />

        {/* Open Graph */}
        <meta property="og:title" content="Product Photography Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Professional product shoots that increase conversions and boost your brand visibility." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/product-photography" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Product Photography Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="High-quality product photography for e-commerce and marketing success." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Product Photography & Shoot Services in India</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we provide high-quality
          product photography and professional shoot services that help
          businesses showcase their products in the most attractive and
          engaging way to increase conversions and sales.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Product Shoot Services</h2>

        <ul>
          <li>E-commerce Product Photography</li>
          <li>Amazon & Flipkart Product Shoots</li>
          <li>Social Media Product Shoots</li>
          <li>Creative Advertising Shoots</li>
          <li>Studio & Lifestyle Photography</li>
          <li>Product Video Shoots</li>
          <li>Editing & Image Enhancement</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Professional Product Presentation</h2>

        <p>
          We focus on lighting, composition, angles, and editing to create
          visually appealing images that highlight your product features,
          build customer trust, and increase online sales.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Professional photography equipment & setup</li>
          <li>Creative and modern product presentation</li>
          <li>High-quality editing and retouching</li>
          <li>Images optimized for e-commerce & ads</li>
          <li>Affordable and reliable service</li>
        </ul>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Boost Your Product Sales</h2>

        <p>
          High-quality product images build trust and increase conversions.
          Let Skyline Bussiness Solution help you create stunning visuals
          that drive results.
        </p>

        <button className="cta-btn">Get Started</button>
      </section>

      {/* ✅ SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Product Photography Services",
            "provider": {
              "@type": "Organization",
              "name": "Skyline Bussiness Solution",
              "url": "https://yourdomain.com"
            },
            "areaServed": "India",
            "description": "Professional product photography services for e-commerce, advertising, and social media marketing."
          }),
        }}
      />

    </main>
  );
};

export default ProductShoot;
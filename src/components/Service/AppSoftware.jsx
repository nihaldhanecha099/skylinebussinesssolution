import React from 'react';
import { Helmet } from "react-helmet";
import "./AppSoftware.css";

const AppSoftware = () => {
  return (
    <main className="appsoftware-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Application Software Development | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Skyline Bussiness Solution offers custom application software development including web apps, mobile apps, CRM, ERP, and cloud solutions to grow your business." 
        />

        <meta 
          name="keywords" 
          content="application software development, web app development, mobile app development, CRM ERP software, cloud applications, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/app-software" />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Application Software Development Services</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we provide powerful and
          scalable application software development services that help businesses
          improve productivity, automate processes, and grow faster in the
          digital world.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Application Development Services</h2>

        <ul>
          <li>Custom Business Software Development</li>
          <li>Web Application Development</li>
          <li>Mobile Application Development</li>
          <li>CRM & ERP Software Solutions</li>
          <li>Cloud-Based Applications</li>
          <li>Software Maintenance & Support</li>
        </ul>
      </section>

      {/* WHY CHOOSE US */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Experienced development team</li>
          <li>Modern technologies and frameworks</li>
          <li>Secure and scalable solutions</li>
          <li>Affordable development packages</li>
          <li>Ongoing support and maintenance</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Grow Your Business with Smart Software</h2>

        <p>
          Our goal is to build innovative and efficient software solutions that
          help businesses streamline operations, improve customer experiences,
          and achieve long-term success.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Application Software Development",
          "provider": {
            "@type": "Organization",
            "name": "Skyline Bussiness Solution",
            "url": "https://yourdomain.com"
          },
          "areaServed": "Worldwide",
          "description": "Custom application software development services including web apps, mobile apps, CRM, ERP, and cloud solutions."
        })}
      </script>

    </main>
  );
};

export default AppSoftware;
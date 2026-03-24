import React from 'react';
import { Helmet } from "react-helmet";
import "./VideoEditing.css";

const VideoEditing = () => {
  return (
    <main className="video-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Video Editing Services in India | Skyline Bussiness Solution</title>

        <meta 
          name="description" 
          content="Skyline Bussiness Solution offers professional video editing services in India for YouTube, social media, reels, and marketing campaigns to boost engagement and brand growth." 
        />

        <meta 
          name="keywords" 
          content="video editing services India, YouTube video editing, reels editing, social media video editing, promotional video editing, Skyline Bussiness Solution" 
        />

        <link rel="canonical" href="https://yourdomain.com/video-editing" />

        {/* Open Graph */}
        <meta property="og:title" content="Video Editing Services | Skyline Bussiness Solution" />
        <meta property="og:description" content="Create engaging videos for YouTube, reels, and marketing campaigns." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/video-editing" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Video Editing Services | Skyline Bussiness Solution" />
        <meta name="twitter:description" content="Professional video editing to boost engagement and grow your brand." />
      </Helmet>

      {/* HEADER */}
      <header>
        <h1>Professional Video Editing Services in India</h1>

        <p>
          At <strong>Skyline Bussiness Solution</strong>, we offer creative and
          professional video editing services that help businesses create
          engaging content for YouTube, Instagram Reels, and digital marketing.
          High-quality videos are essential for modern brand growth and audience engagement.
        </p>
      </header>

      {/* SERVICES */}
      <section>
        <h2>Our Video Editing Services</h2>

        <ul>
          <li>YouTube Video Editing</li>
          <li>Instagram Reels & Short Video Editing</li>
          <li>Promotional & Marketing Videos</li>
          <li>Corporate & Business Videos</li>
          <li>Product Promotion Videos</li>
          <li>Social Media Video Editing</li>
        </ul>
      </section>

      {/* STRATEGY */}
      <section>
        <h2>Creative Storytelling Through Video</h2>

        <p>
          Our team focuses on storytelling, smooth transitions, modern effects,
          sound design, and engaging visuals to create impactful videos that
          deliver your message effectively and increase viewer retention.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section>
        <h2>Why Choose Skyline Bussiness Solution?</h2>

        <ul>
          <li>Creative and professional editing style</li>
          <li>High-quality transitions and visual effects</li>
          <li>Optimized videos for all platforms</li>
          <li>Fast delivery and reliable service</li>
          <li>Affordable pricing for businesses</li>
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Grow Your Brand with Video Content</h2>

        <p>
          Video content is one of the most powerful marketing tools today.
          Skyline Bussiness Solution helps you create compelling videos
          that boost engagement, increase reach, and drive results.
        </p>
      </section>

      {/* ✅ SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Video Editing Services",
            "provider": {
              "@type": "Organization",
              "name": "Skyline Bussiness Solution",
              "url": "https://yourdomain.com"
            },
            "areaServed": "India",
            "description": "Professional video editing services for YouTube, reels, social media, and marketing campaigns."
          }),
        }}
      />

    </main>
  );
};

export default VideoEditing;
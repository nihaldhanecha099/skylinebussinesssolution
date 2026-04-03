import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import "./Blog.css";

import img1 from "../Asstets/blog1.jpg";
import img2 from "../Asstets/blog2.jpg";
import img3 from "../Asstets/blog3.jpg";
import img4 from "../Asstets/blog4.png";
import img5 from "../Asstets/blog5.jpg";
import img6 from "../Asstets/blog6.jpg";
import img7 from "../Asstets/blog7.jpg";
import img8 from "../Asstets/blog8.jpg";
import img9 from "../Asstets/blog9.jpg";
import img10 from "../Asstets/blog10.jpg";

const Blog = () => {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  // ================= BLOG + ARTICLE DATA =================
  const content = [
    {
      id: 1,
      type: "blog",
      title: "SEO Strategies for Business Growth",
      short: "Search engine optimization helps businesses improve visibility...",
      full: `Search engine optimization is one of the most important digital marketing strategies. It improves rankings, traffic, and brand visibility. Businesses using SEO gain long-term growth and better user engagement.`,
      img: img1,
      alt: "SEO strategies for business growth",
    },
    {
      id: 2,
      type: "blog",
      title: "Why Every Company Needs a Professional Website",
      short: "A professional website acts as a digital office...",
      full: `A website represents your brand online. It builds trust, explains services, and helps customers connect with your business anytime.`,
      img: img2,
      alt: "professional business website design",
    },
    {
      id: 3,
      type: "blog",
      title: "Modern Web Development Technologies",
      short: "Modern technologies help build fast websites...",
      full: `Technologies like React, HTML, CSS, and JavaScript enable developers to create fast, scalable, and responsive web applications.`,
      img: img3,
      alt: "modern web development technologies",
    },
    {
      id: 4,
      type: "blog",
      title: "Importance of User Experience",
      short: "User experience affects engagement...",
      full: `Good UX design improves navigation, increases time on site, and boosts conversions. Search engines also rank user-friendly websites higher.`,
      img: img4,
      alt: "user experience design importance",
    },
    {
      id: 5,
      type: "blog",
      title: "Future of Digital Technology",
      short: "AI and automation are shaping the future...",
      full: `Digital transformation with AI, cloud computing, and automation is helping businesses grow faster and smarter in competitive markets.`,
      img: img5,
      alt: "future of digital technology AI automation",
    },
    // ARTICLES
    {
      id: 6,
      type: "article",
      title: "Complete Guide to SEO",
      short: "SEO improves website visibility...",
      full: `SEO includes keyword research, on-page optimization, backlinks, and technical SEO to improve rankings and traffic.`,
      img: img6,
      alt: "complete SEO guide on page off page",
    },
    {
      id: 7,
      type: "article",
      title: "Web Development for Businesses",
      short: "Web development builds digital presence...",
      full: `A strong website helps businesses communicate, sell services, and build credibility online.`,
      img: img7,
      alt: "web development services for business",
    },
    {
      id: 8,
      type: "article",
      title: "Digital Marketing Strategies",
      short: "Marketing connects businesses to customers...",
      full: `Digital marketing includes SEO, social media, ads, and content marketing to grow business online.`,
      img: img8,
      alt: "digital marketing strategies SEO social media ads",
    },
    {
      id: 9,
      type: "article",
      title: "Website Security Importance",
      short: "Security protects user data...",
      full: `Using HTTPS, encryption, and secure hosting ensures user trust and safe transactions.`,
      img: img9,
      alt: "website security HTTPS encryption importance",
    },
    {
      id: 10,
      type: "article",
      title: "Digital Transformation",
      short: "Technology is changing business...",
      full: `Companies adopting digital tools improve efficiency, reduce costs, and scale faster.`,
      img: img10,
      alt: "digital transformation business technology growth",
    },
  ];

  const blogs = content.filter((item) => item.type === "blog");
  const articles = content.filter((item) => item.type === "article");

  return (
    <div className="blog-page">
      {/* SEO Meta */}
      <Helmet>
        <title>Skyline Bussiness Solution | Blogs & Articles</title>
        <meta
          name="description"
          content="Explore blogs and articles by Skyline Bussiness Solution at skylinebussinesssolutions.com on SEO, web development, digital marketing, and business growth."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://skylinebussinesssolutions.com/blog"
        />
      </Helmet>

      <h1 className="main-title">
        Skyline Bussiness Solution Knowledge Hub
      </h1>

      {/* BLOG SECTION */}
      <h2 className="section-title">Our Blogs</h2>
      <div className="blog-container">
        {blogs.map((item) => (
          <article className="blog-card" key={item.id}>
            <img
              src={item.img}
              alt={`${item.alt} - Skyline Bussiness Solution`}
              loading="lazy"
              className="blog-img"
            />
            <h3>{item.title}</h3>
            <p>{openId === item.id ? item.full : item.short}</p>
            <button onClick={() => handleToggle(item.id)}>
              {openId === item.id ? "Show Less" : "See More"}
            </button>
          </article>
        ))}
      </div>

      {/* ARTICLE SECTION */}
      <h2 className="section-title">Our Articles</h2>
      <div className="article-container">
        {articles.map((item) => (
          <article className="article-card" key={item.id}>
            <img
              src={item.img}
              alt={`${item.alt} - Skyline Bussiness Solution`}
              loading="lazy"
              className="blog-img"
            />
            <h3>{item.title}</h3>
            <p>{openId === item.id ? item.full : item.short}</p>
            <button onClick={() => handleToggle(item.id)}>
              {openId === item.id ? "Show Less" : "See More"}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
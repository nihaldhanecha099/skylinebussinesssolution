import React from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import "./ServiceHomePage.css";

// Images
import appSoftwareImg from "../../Asstets/AppSoftware.png";
import contentWritingImg from "../../Asstets/Content Writing.png";
import influencerMarketingImg from "../../Asstets/Influencer Marketing.png";
import onlineBrandingImg from "../../Asstets/Online Branding.png";
import performanceMarketingImg from "../../Asstets/performanceMarketing.png";
import productShootImg from "../../Asstets/productShootImg.png";
import seoImg from "../../Asstets/seoImg.png";
import socialMediaImg from "../../Asstets/socialMediaImg.png";
import videoEditingImg from "../../Asstets/videoEditing.png";

const services = [
  { title: "App Software", category: "Development", image: appSoftwareImg, path: "/app-software" },
  { title: "Content Writing", category: "Marketing", image: contentWritingImg, path: "/content-writing" },
  { title: "Influencer Marketing", category: "Social Growth", image: influencerMarketingImg, path: "/influencer-marketing" },
  { title: "Online Branding", category: "Branding", image: onlineBrandingImg, path: "/online-branding" },
  { title: "Performance Marketing", category: "Ads & ROI", image: performanceMarketingImg, path: "/performance-marketing" },
  { title: "Product Photography", category: "Photography", image: productShootImg, path: "/product-photography" }, // ✅ fixed
  { title: "SEO Services", category: "Search Engine", image: seoImg, path: "/seo-services" }, // ✅ fixed
  { title: "Social Media Management", category: "Engagement", image: socialMediaImg, path: "/social-media-management" }, // ✅ fixed
  { title: "Video Editing", category: "Production", image: videoEditingImg, path: "/video-editing" },
];

const ServiceHomePage = () => {
  const navigate = useNavigate();

  return (
    <main className="services-container">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Our Services | Skyline Bussiness Solutions</title>

        <meta 
          name="description" 
          content="Explore our digital services including SEO, social media management, app development, influencer marketing, and more." 
        />

        <link rel="canonical" href="https://yourdomain.com/services" />
      </Helmet>

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Our Services
      </motion.h1>

      {/* SUBTEXT */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Skyline Bussiness Solutions provides high-quality digital services
        to help your business grow faster and smarter.
      </motion.p>

      {/* GRID */}
      <motion.div
        className="services-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: {
            transition: { staggerChildren: 0.15 }
          }
        }}
      >
        {services.map((service, index) => (
          <motion.div
            className="service-card"
            key={index}
            onClick={() => navigate(service.path)}

            variants={{
              hidden: { opacity: 0, y: 40, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1 }
            }}
            transition={{ duration: 0.4 }}
          >
            {/* ✅ SEO ALT TAG */}
            <img 
              src={service.image} 
              alt={`${service.title} services by Skyline Business Solutions`} 
            />

            <div className="service-info">
              <h3>{service.title}</h3>
              <p>{service.category}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </main>
  );
};

export default ServiceHomePage;
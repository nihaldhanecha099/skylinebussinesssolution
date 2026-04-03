import React, { useRef, useEffect } from "react";
import { Helmet } from "react-helmet";
import "./Project.css";

import p1 from "../../Asstets/p-fitness.png";
import p2 from "../../Asstets/p-Startup Branding Campaign.png";
import p3 from "../../Asstets/p-Hotel Booking Platform.png";
import p4 from "../../Asstets/p-Manufacturing Automation App.png";
import p5 from "../../Asstets/p-Real Estate Website.png";
import p6 from "../../Asstets/p-Education Platform.png";
import p7 from "../../Asstets/p-Legal Firm Branding.png";
import p8 from "../../Asstets/p-NGO Awareness Campaign.png";
import p9 from "../../Asstets/p-Investing & Trading Dashboard.png";
import p10 from "../../Asstets/p-Event Management Website.png";

const projects = [
  { title: "Fitness App Development Project", image: p1 },
  { title: "Startup Branding Campaign Project", image: p2 },
  { title: "Hotel Booking Platform Development", image: p3 },
  { title: "Manufacturing Automation Application", image: p4 },
  { title: "Real Estate Website Development", image: p5 },
  { title: "Education Platform Web App", image: p6 },
  { title: "Legal Firm Branding Design", image: p7 },
  { title: "NGO Awareness Digital Campaign", image: p8 },
  { title: "Investing & Trading Dashboard UI", image: p9 },
  { title: "Event Management Website Design", image: p10 },
];

const Project = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const track = trackRef.current;

      if (!section || !track) return;

      const rect = section.getBoundingClientRect();

      if (rect.top > window.innerHeight || rect.bottom < 0) return;

      const scrollProgress =
        -rect.top / (section.offsetHeight - window.innerHeight);

      const maxScroll = track.scrollWidth - window.innerWidth;

      const progress = Math.max(0, Math.min(1, scrollProgress));

      track.style.transform = `translateX(-${maxScroll * progress}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section 
      className="horizontal-section" 
      ref={sectionRef}
      aria-label="Our Projects Section"
    >

      {/* ✅ SEO META */}
      <Helmet>
        <title>Our Projects | Skyline Bussiness Solution Portfolio</title>
        <meta 
          name="description" 
          content="Explore Skyline Bussiness Solution portfolio at skylinebussinesssolutions.com including web development, branding, digital marketing, and software projects delivered to clients worldwide." 
        />
        <link rel="canonical" href="https://skylinebussinesssolutions.com/projects" />
      </Helmet>

      <header>
        <h1 className="project-heading">
          Our Web Development & Digital Projects
        </h1>
      </header>

      <div className="horizontal-sticky">
        <div className="scroll-track" ref={trackRef}>

          {projects.map((project, index) => (
            <article className="horizontal-card" key={index}>

              {/* ✅ IMAGE SEO */}
              <img 
                src={project.image} 
                alt={`${project.title} - Skyline Bussiness Solution project`}
                loading="lazy"
              />

              <h2>{project.title}</h2>

            </article>
          ))}

        </div>
      </div>

    </section>
  );
};

export default Project;
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import "./ClintReview.css";

// IMPORT IMAGES
import client1 from "../Asstets/r-1.jpg";
import client2 from "../Asstets/r4.jpg";
import client3 from "../Asstets/r3.jpg";
import client4 from "../Asstets/r7.jpg";
import client5 from "../Asstets/r5.jpg";
import client6 from "../Asstets/r-1.jpg";
import client7 from "../Asstets/r6.jpg";
import client8 from "../Asstets/r2.jpg";
import client9 from "../Asstets/r5.jpg";
import client10 from "../Asstets/r9.jpg";

const ClintReview = () => {

  const reviews = [
    { name:"Rahul Sharma", company:"TechNova Pvt Ltd", img:client1, text:"Skyline Bussiness Solution created an excellent website for our business. The design and performance are outstanding." },
    { name:"Priya Mehta", company:"DigitalWave", img:client2, text:"Their SEO team improved our website ranking within a few months. Highly professional service." },
    { name:"Amit Patel", company:"NextGen Systems", img:client3, text:"The development team delivered a fast and responsive web application that exceeded expectations." },
    { name:"Sarah Johnson", company:"Global Marketing Hub", img:client4, text:"Skyline helped us build a strong online presence with modern design and marketing strategies." },
    { name:"David Lee", company:"FutureTech", img:client5, text:"Amazing experience working with their developers. The project was delivered on time." },
    { name:"Rohan Gupta", company:"Bright Solutions", img:client6, text:"Their digital marketing services significantly improved our brand visibility." },
    { name:"Emily Carter", company:"Creative Labs", img:client7, text:"Professional team with great communication and high quality development work." },
    { name:"Vikram Singh", company:"SmartTech India", img:client8, text:"Our website performance improved dramatically after their optimization." },
    { name:"Daniel Brown", company:"CloudEdge", img:client9, text:"Reliable and skilled team that understands modern web technologies." },
    { name:"Ananya Verma", company:"Innovate Digital", img:client10, text:"Their UI design and development services helped us attract more clients." }
  ];

  /* ================= REVIEW SLIDER ================= */
  const [start, setStart] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStart((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  const visibleReviews = [
    reviews[start % reviews.length],
    reviews[(start + 1) % reviews.length],
    reviews[(start + 2) % reviews.length],
    reviews[(start + 3) % reviews.length]
  ];

  /* ================= COUNTER ================= */
  const [counts, setCounts] = useState({
    years: 0,
    companies: 0,
    clients: 0
  });

  useEffect(() => {
    let step = 0;
    const duration = 2000;
    const stepTime = 20;
    const totalSteps = duration / stepTime;

    const incYears = 4 / totalSteps;
    const incCompanies = 488 / totalSteps;
    const incClients = 750 / totalSteps;

    const counter = setInterval(() => {
      step++;

      setCounts((prev) => ({
        years: Math.min(4, prev.years + incYears),
        companies: Math.min(488, prev.companies + incCompanies),
        clients: Math.min(750, prev.clients + incClients)
      }));

      if (step >= totalSteps) clearInterval(counter);

    }, stepTime);

    return () => clearInterval(counter);
  }, []);

  return (
    <section className="review-section">

      {/* ✅ SEO META */}
      <Helmet>
        <title>Client Reviews | Skyline Bussiness Solution</title>
        <meta 
          name="description" 
          content="Read client reviews of Skyline Bussiness Solution at skylinebussinesssolutions.com. Trusted by 700+ clients for web development, SEO, and digital marketing services." 
        />
        <link rel="canonical" href="https://skylinebussinesssolutions.com/reviews" />
      </Helmet>

      <h2 className="review-title">Client Reviews</h2>

      <div className="review-row">
        {visibleReviews.map((review, index) => (
          <article className="review-card" key={index}>

            <div className="client-top">
              <img 
                src={review.img} 
                alt={`${review.name} from ${review.company} review - Skyline Bussiness Solution`}
                loading="lazy"
                className="client-img" 
              />

              <div>
                <h3>{review.name}</h3>
                <span>{review.company}</span>
                <div className="stars" aria-label="5 star rating">★★★★★</div>
              </div>
            </div>

            <p className="review-text">"{review.text}"</p>

          </article>
        ))}
      </div>

      {/* EXPERIENCE SECTION */}
      <div className="experience-section">

        <div className="exp-circle">
          <div className="inner-text">
            <h2>{Math.floor(counts.years)}+</h2>
            <p>Years of Experience</p>
          </div>
          <div className="orbit"></div>
        </div>

        <div className="exp-circle">
          <div className="inner-text">
            <h2>{Math.floor(counts.companies)}+</h2>
            <p>Companies Worked With</p>
          </div>
          <div className="orbit"></div>
        </div>

        <div className="exp-circle">
          <div className="inner-text">
            <h2>{Math.floor(counts.clients)}+</h2>
            <p>Happy Clients</p>
          </div>
          <div className="orbit"></div>
        </div>

        <div className="exp-circle">
          <div className="inner-text">
            <h2>Quality</h2>
            <p>What You Expect, We Deliver More Than That</p>
          </div>
          <div className="orbit"></div>
        </div>

      </div>

    </section>
  );
};

export default ClintReview;
import { useState, useEffect } from "react";
import "./Slider.css";

import img1 from "../../Asstets/google ads.png";
import img2 from "../../Asstets/digital marketing.png";
import img3 from "../../Asstets/grow your business.png";
import img4 from "../../Asstets/seeo.png";

const slides = [
  {
    image: img1,
    title: "Google Ads Marketing Services",
    text: "Reach more customers with powerful Google Ads campaigns.",
    alt: "Illustration showing Google Ads marketing strategies"
  },
  {
    image: img2,
    title: "Digital Marketing Solutions",
    text: "Boost your online presence and grow faster with expert strategies.",
    alt: "Graphic representing digital marketing and online growth"
  },
  {
    image: img3,
    title: "Grow Your Business",
    text: "We help businesses grow with smart, proven strategies.",
    alt: "Visual of business growth and strategy development"
  },
  {
    image: img4,
    title: "SEO Optimization Services",
    text: "Rank higher on Google and increase website traffic efficiently.",
    alt: "SEO optimization concept with analytics and ranking"
  }
];

function Slider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="slider-container" aria-label="Main slider showcasing services">
      
      <img
        src={slides[current].image}
        alt={slides[current].alt}
        className="slider-image"
        loading="lazy"
      />

      <div className="slider-content">
        {/* <h2>{slides[current].title}</h2>
        <p>{slides[current].text}</p> */}

        <div className="slider-buttons">
          {/* <a href="/contact" className="btn-primary">Contact Us</a>
          <a href="/about" className="btn-secondary">About Us</a> */}
        </div>
      </div>
    </section>
  );
}

export default Slider;
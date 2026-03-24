import React from "react";
import "./WeWorkWith.css";

import c1 from "../Asstets/c1.png";
import c2 from "../Asstets/c2.png";
import c3 from "../Asstets/c3.png";
import c4 from "../Asstets/c4.png";
import c5 from "../Asstets/c5.png";
import c6 from "../Asstets/c6.png";
import c7 from "../Asstets/c7.png";
import c8 from "../Asstets/c8.png";
import c9 from "../Asstets/c9.png";
import c10 from "../Asstets/c10.png";

const companies = [
  { src: c1, name: "Company 1" },
  { src: c2, name: "Company 2" },
  { src: c3, name: "Company 3" },
  { src: c4, name: "Company 4" },
  { src: c5, name: "Company 5" },
  { src: c6, name: "Company 6" },
  { src: c7, name: "Company 7" },
  { src: c8, name: "Company 8" },
  { src: c9, name: "Company 9" },
  { src: c10, name: "Company 10" },
];

const WeWorkWith = () => {
  return (
    <section className="company-section" aria-label="Companies We Work With">
      <h2 className="company-title">Companies We Work With</h2>

      <div className="slider">
        <div className="slide-track">
          {/* Map companies for infinite slider */}
          {companies.concat(companies).map((company, index) => (
            <img
              key={index}
              src={company.src}
              alt={`Logo of ${company.name}`}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeWorkWith;
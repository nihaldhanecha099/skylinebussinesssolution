import React, { Suspense } from "react";
import { Helmet } from "react-helmet";
import Slider from "../components/Slider/Slider";
import ServiceHomePage from "../components/ServiceHomePage/ServiceHomePage";

// Lazy-loaded sections
const Project = React.lazy(() => import("../components/Project/Project"));
const Blog = React.lazy(() => import("../Blog/Blog"));
const ClintReview = React.lazy(() => import("../ClintReview/ClintReview"));
const WeWorkWith = React.lazy(() => import("../WeWorkWith/WeWorkWith"));

const Home = () => {
  return (
    <>
      {/* SEO Meta */}
      <Helmet>
        <title>Skyline Business Solutions | Professional IT Services</title>
        <meta
          name="description"
          content="Skyline Business Solutions provides professional IT services including web development, SEO, digital marketing, branding, and software solutions to help businesses grow online."
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <main>
        {/* Slider Section */}
        <section aria-label="Homepage Slider">
          <Slider />
        </section>

        {/* Services Section */}
        <section aria-label="Our Services">
          <ServiceHomePage />
        </section>

        {/* Projects Section */}
        <section aria-label="Our Projects">
          <Suspense fallback={<div>Loading Projects...</div>}>
            <Project />
          </Suspense>
        </section>

        {/* Client Reviews */}
        <section aria-label="Client Reviews">
          <Suspense fallback={<div>Loading Reviews...</div>}>
            <ClintReview />
          </Suspense>
        </section>

        {/* Blog Section */}
        <section aria-label="Latest Blog Posts">
          <Suspense fallback={<div>Loading Blog...</div>}>
            <Blog />
          </Suspense>
        </section>

        {/* Partners Section */}
        <section aria-label="Companies We Work With">
          <Suspense fallback={<div>Loading Companies...</div>}>
            <WeWorkWith />
          </Suspense>
        </section>
      </main>
    </>
  );
};

export default Home;
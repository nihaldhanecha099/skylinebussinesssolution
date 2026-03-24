import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaComment, FaWhatsapp } from "react-icons/fa";
import { Helmet } from "react-helmet";
import "./Contact.css";

const Contact = () => {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.target);

    fetch("https://formspree.io/f/xkoqqrnk", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (response.ok) {
          setStatus("✅ Message sent successfully!");
          e.target.reset();
          setTimeout(() => setStatus(""), 5000); // auto-clear status
        } else {
          response.json().then((data) => {
            setStatus(
              data?.errors
                ? data.errors.map((err) => err.message).join(", ")
                : "❌ Failed to send message."
            );
          });
        }
      })
      .catch(() => {
        setStatus("❌ Failed to send message. Try again later.");
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <main className="contact-wrapper">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Contact Us | Skyline Bussiness Solutions</title>
        <meta
          name="description"
          content="Get in touch with Skyline Bussiness Solutions. Fill out the contact form or chat with us on WhatsApp for quick assistance."
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* LEFT FORM */}
      <section className="contact-form-container dark-theme">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Fill out the form or reach us via WhatsApp.</p>

        <form onSubmit={handleSubmit} className="contact-form" aria-label="Contact Form">
          <div className="input-group">
            <FaUser className="icon" />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              aria-label="Your Name"
            />
          </div>

          <div className="input-group">
            <FaEnvelope className="icon" />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              aria-label="Your Email"
            />
          </div>

          <div className="input-group">
            <FaPhone className="icon" />
            <input
              type="tel"
              name="phone"
              placeholder="Your Contact Number"
              required
              pattern="^\+?\d{10,13}$"
              aria-label="Your Phone Number"
            />
          </div>

          <div className="input-group">
            <FaComment className="icon" />
            <textarea
              name="message"
              placeholder="Your Message"
              required
              aria-label="Your Message"
            ></textarea>
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>

        {status && (
          <p className="status-message" aria-live="polite">
            {status}
          </p>
        )}
      </section>

      {/* RIGHT WHATSAPP BOX */}
      <aside className="whatsapp-box">
        <FaWhatsapp className="whatsapp-icon" />
        <h2>Chat on WhatsApp</h2>
        <p>+91 96300 85601</p>
        <a
          href="https://wa.me/919630085601"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          Start Chat
        </a>
      </aside>
    </main>
  );
};

export default Contact;
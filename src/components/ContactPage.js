import React from "react";

export default function ContactPage() {
  return (
    <div className="contactPage">
      <h1>📞 Contact Us</h1>

      <form className="contactForm">
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea placeholder="Your Message"></textarea>

        <button>Send Message</button>
      </form>
    </div>
  );
}
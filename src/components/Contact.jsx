
import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";

const CONTACT_EMAIL = ""; // Add your verified public email here

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!CONTACT_EMAIL) {
      alert("Contact email has not been configured yet.");
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="portfolio-section">

      <div className="section-heading">
        <span className="section-tag">08 / GET IN TOUCH</span>
        <h2>Let's <span>Connect</span></h2>
        <p>Open to professional connections and collaborations</p>
      </div>

      <div className="contact-grid">

        <div className="glass-card contact-info">

          <h3>Get In Touch</h3>

          <p>
            Interested in technology, research or collaborating
            on innovative projects? Feel free to connect with me.
          </p>

          <div className="contact-item">
            <MapPin size={25} />
            <div>
              <h4>Location</h4>
              <p>Hyderabad, Telangana, India</p>
            </div>
          </div>

          {CONTACT_EMAIL && (
            <div className="contact-item">
              <Mail size={25} />
              <div>
                <h4>Email</h4>
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          )}

        </div>

        <form
          className="glass-card contact-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="name">Your Name</label>

          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Your Email</label>

          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="message">Your Message</label>

          <textarea
            id="message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            required
          />

          <button type="submit" className="primary-button">
            Send Message <Send size={19} />
          </button>

        </form>

      </div>

      <footer className="footer">
        <h3>UR<span>.AI</span></h3>
        <p>Designed & Developed by Undrathi Raviteja</p>
        <p>© {new Date().getFullYear()} All Rights Reserved.</p>
      </footer>

    </section>
  );
}

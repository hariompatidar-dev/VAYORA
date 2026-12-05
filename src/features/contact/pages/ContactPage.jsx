import { useState } from "react";
import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader.jsx";
import "../../../components/common/EditorialPages.css";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@vayora.example",
    href: "mailto:hello@vayora.example",
  },
  {
    icon: Phone,
    label: "Call",
    value: "+91 80 4000 2480",
    href: "tel:+918040002480",
  },
  { icon: MapPin, label: "Our studio", value: "Indiranagar, Bengaluru, India" },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function submitMessage(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className="feature-page contact-page">
      <PageHeader
        breadcrumbs={[{ label: "Contact" }]}
        eyebrow="LET’S BEGIN WITH A CONVERSATION"
        title="Tell us what you’re dreaming of."
        description="A place you can’t stop thinking about, a question about a journey, or just a feeling you want to follow. We’re listening."
      />
      <section className="feature-section">
        <div className="feature-section-inner contact-layout">
          <form className="contact-form" onSubmit={submitMessage}>
            <p className="feature-kicker">A NOTE TO OUR TRAVEL DESIGNERS</p>
            <h2>What would you like to explore?</h2>
            <div className="contact-form-grid">
              <label className="feature-field">
                <span>Your name</span>
                <input
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Name"
                />
              </label>
              <label className="feature-field">
                <span>Email address</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                />
              </label>
              <label className="feature-field contact-form-grid__wide">
                <span>What’s on your mind?</span>
                <select name="topic" defaultValue="planning">
                  <option value="planning">Planning a journey</option>
                  <option value="existing">An existing booking</option>
                  <option value="other">Something else</option>
                </select>
              </label>
              <label className="feature-field contact-form-grid__wide">
                <span>Your note</span>
                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder="A place, a pace, a feeling…"
                />
              </label>
            </div>
            <button className="feature-submit" type="submit">
              Send a note <ArrowRight size={16} aria-hidden="true" />
            </button>
            <p className="contact-demo-note">
              Frontend demo: this form does not send or store a message.
            </p>
            {sent && (
              <p className="feature-status" role="status">
                Thank you for sharing your idea. Your note is ready for a Vayora
                travel designer in this demo.
              </p>
            )}
          </form>
          <aside className="contact-card">
            <p className="feature-kicker">HERE WHEN YOU NEED US</p>
            <h2>Good journeys start with good questions.</h2>
            <p>
              Our small team is here to help you find the details that make a
              trip feel like yours.
            </p>
            <div className="contact-details-list">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div className="contact-detail" key={label}>
                  <span>
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <small>{label}</small>
                    {href ? (
                      <a href={href}>{value}</a>
                    ) : (
                      <strong>{value}</strong>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="contact-hours">
              <Clock3 size={14} aria-hidden="true" /> Monday–Friday ·
              10:00–18:00 IST
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}

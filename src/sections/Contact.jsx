import { Mail } from "lucide-react";
import { PROFILE } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-inner">
        <p className="eyebrow eyebrow-center">
          <span>04</span>
          <span className="eyebrow-slash">/</span>
          <span>CONTACT</span>
        </p>
        <h2 className="contact-title">{PROFILE.contact.title}</h2>
        <p className="contact-text">{PROFILE.contact.text}</p>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Portfolio Inquiry")}&body=${encodeURIComponent("Hi Jhuren,\n\n")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-mono email-link"
          aria-label={`Email ${PROFILE.email} using Gmail`}
        >
          <Mail size={17} strokeWidth={2} aria-hidden="true" />
          <span>Get in Touch</span>
        </a>
      </div>
    </section>
  );
}

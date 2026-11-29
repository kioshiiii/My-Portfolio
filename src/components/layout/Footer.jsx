import { PROFILE } from "../../data/profile";
import { SOCIALS } from "../../data/socials";
import { ArrowUp } from "lucide-react";

const SOCIAL_ICONS = {
  GITHUB: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a11.3 11.3 0 0 0-3.57 22c.57.1.78-.24.78-.55v-2.1c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.44-2.27 1.17-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.13 1.17A10.9 10.9 0 0 1 12 6.9c.97 0 1.94.13 2.85.38 2.17-1.48 3.12-1.17 3.12-1.17.63 1.58.24 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.23 5.64.41.35.78 1.05.78 2.12v3.14c0 .31.21.66.79.55A11.3 11.3 0 0 0 12 .7Z" />
    </svg>
  ),
  INSTAGRAM: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  FACEBOOK: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 8.5V7c0-.7.4-1.2 1.3-1.2h2V2.4c-.7-.1-1.7-.2-2.7-.2-2.7 0-4.6 1.6-4.6 4.6v1.7H7v3.8h3V22h4v-9.7h3.2l.5-3.8H14Z" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <a href="#top" className="footer-brand" aria-label="Back to the top">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </a>

        <div className="footer-socials" aria-label="Social links">
          {SOCIALS.map((social) => {
            const icon = SOCIAL_ICONS[social.label];
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                {icon}
              </a>
            );
          })}
        </div>

        <a className="footer-top" href="#top" aria-label="Back to top" title="Back to top">
          <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

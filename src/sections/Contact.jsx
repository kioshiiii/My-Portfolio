import { Mail } from "lucide-react";
import { PROFILE } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-900 px-0 py-24 pb-[104px] text-slate-50 max-[600px]:py-16 max-[600px]:pb-[72px]">
      <div className="mx-auto flex w-full max-w-[1104px] flex-col items-center px-6 text-center">
        <p className="mb-3 flex justify-center gap-[14px] font-mono text-xs tracking-[.2em] text-teal">
          <span>04</span>
          <span className="text-teal-800">/</span>
          <span>CONTACT</span>
        </p>
        <h2 className="max-w-[760px] font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.1] tracking-[-.02em] max-[600px]:text-[clamp(36px,10vw,48px)]">{PROFILE.contact.title}</h2>
        <p className="my-6 mb-9 max-w-[480px] text-base leading-[1.6] text-slate-300 max-[600px]:my-5 max-[600px]:mb-7">{PROFILE.contact.text}</p>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Portfolio Inquiry")}&body=${encodeURIComponent("Hi Jhuren,\n\n")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[52px] max-w-full items-center justify-center gap-[10px] rounded-[10px] bg-blue px-8 font-mono text-sm font-semibold text-white transition-[filter] duration-150 hover:brightness-90 max-[600px]:px-6"
          aria-label={`Email ${PROFILE.email} using Gmail`}
        >
          <Mail size={17} strokeWidth={2} aria-hidden="true" />
          <span>Get in Touch</span>
        </a>
      </div>
    </section>
  );
}

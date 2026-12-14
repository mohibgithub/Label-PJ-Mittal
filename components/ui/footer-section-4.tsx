"use client";

import * as React from "react";
import { motion, type Variants } from "motion/react";
import { ArrowUp, ArrowUpRight, Clock, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { useReducedMotion } from "../../src/hooks/useReducedMotion";

export type FooterLinkItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type FooterColumn = {
  title: string;
  links: FooterLinkItem[];
};

export type FooterTiming = {
  days: string;
  time: string;
};

export type Footer4Props = {
  brandName?: string;
  kicker?: string;
  statement?: string;
  address?: string;
  mapUrl?: string;
  timings?: FooterTiming[];
  phone?: string;
  email?: string;
  columns: FooterColumn[];
  copyright?: string;
  onBrandClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onBackToTop?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export default function Footer4({
  brandName = "Label PJ Mittal",
  kicker = "Kota · Flagship",
  statement = "Handcrafted couture, bridal ensembles & contemporary silhouettes curated from our Kota flagship.",
  address = "Bheru Gali, Rampura Bazar, Ladpura, Kota, Rajasthan 324006",
  mapUrl = "https://share.google/3DT9VuwuhGB2oaKO0",
  timings = [
    { days: "Mon – Fri", time: "11:00 AM – 7:50 PM" },
    { days: "Saturday", time: "11:00 AM – 7:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  phone = "+91 63769 88942",
  email: contactEmail = "labelpjmittal@gmail.com",
  columns,
  copyright = `© ${new Date().getFullYear()} Label PJ Mittal. All rights reserved.`,
  onBrandClick,
  onBackToTop,
}: Footer4Props) {
  const reducedMotion = useReducedMotion();
  const [email, setEmail] = React.useState("");
  const [statusMsg, setStatusMsg] = React.useState("");

  const containerVariants: Variants = {
    hidden: { opacity: reducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: reducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.14, delayChildren: 0.05 },
    },
  };

  const cardVariants: Variants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reducedMotion
        ? { duration: 0 }
        : { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatusMsg("You are subscribed to Label PJ Mittal private dispatches.");
    setEmail("");
  };

  return (
    <footer className="lpm-ft4-sec" aria-label="Site footer">
      <style>{`
        .lpm-ft4-sec {
          background: var(--rail, #f8f4f1);
          padding: clamp(44px, 5vw, 72px) clamp(16px, 4vw, 56px) clamp(28px, 3vw, 40px);
          color: var(--ink, #35312b);
        }
        .lpm-ft4-wrap {
          max-width: 1660px;
          margin: 0 auto;
        }
        .lpm-ft4-grid {
          display: grid;
          grid-template-columns: minmax(320px, 1.02fr) minmax(0, 1.98fr);
          gap: 16px;
          align-items: stretch;
        }

        /* Left Signature Card (Zero-Radius Architectural Card) */
        .lpm-ft4-dark {
          position: relative;
          overflow: hidden;
          border-radius: 0;
          background:
            radial-gradient(85% 65% at 100% 0%, rgba(216, 167, 160, 0.16), transparent 62%),
            radial-gradient(75% 60% at 0% 100%, rgba(248, 244, 241, 0.09), transparent 60%),
            var(--secondary, #35312b);
          color: #f8f4f1;
          border: 1px solid rgba(53, 49, 43, 0.24);
          padding: clamp(24px, 3vw, 40px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
          min-height: 480px;
        }
        .lpm-ft4-dark::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px);
          background-size: 18px 18px;
          pointer-events: none;
          mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.55), transparent 78%);
          -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.55), transparent 78%);
        }
        .lpm-ft4-top,
        .lpm-ft4-dark-foot {
          position: relative;
          z-index: 1;
        }
        .lpm-ft4-brand-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .lpm-ft4-brand {
          font-family: var(--display, 'Clash Display', sans-serif);
          font-weight: 500;
          font-size: clamp(19px, 1.6vw, 23px);
          letter-spacing: .14em;
          text-transform: uppercase;
          color: #ffffff;
        }
        .lpm-ft4-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 11px;
          border-radius: 0;
          background: var(--accent, #aa4e2c);
          border: 1px solid var(--accent, #aa4e2c);
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 10.5px;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: #ffffff;
        }
        .lpm-ft4-statement {
          font-family: var(--display, 'Clash Display', sans-serif);
          font-weight: 400;
          font-size: clamp(21px, 1.9vw, 27px);
          line-height: 1.24;
          letter-spacing: .015em;
          color: #f8f4f1;
          text-wrap: balance;
          max-width: 26ch;
          margin-top: 22px;
        }
        .lpm-ft4-boutique-card {
          border-radius: 0;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.13);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .lpm-ft4-meta-block {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .lpm-ft4-meta-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 10.5px;
          letter-spacing: .11em;
          text-transform: uppercase;
          color: var(--rose, #d8a7a0);
        }
        .lpm-ft4-address-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .lpm-ft4-address {
          font-size: 12.5px;
          line-height: 1.5;
          color: rgba(248, 244, 241, 0.9);
          max-width: 30ch;
        }
        .lpm-ft4-meta-split {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.11);
        }
        .lpm-ft4-timings {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .lpm-ft4-timing-row {
          display: flex;
          justify-content: space-between;
          gap: 8px;
          font-size: 11px;
          line-height: 1.45;
          color: rgba(248, 244, 241, 0.68);
          font-variant-numeric: tabular-nums;
        }
        .lpm-ft4-timing-row b {
          font-weight: 400;
          color: #ffffff;
        }
        .lpm-ft4-contact-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .lpm-ft4-contact-link {
          font-size: 12px;
          line-height: 1.45;
          color: #ffffff;
          width: fit-content;
          transition: color .2s;
          word-break: break-word;
        }
        .lpm-ft4-contact-link:hover {
          color: var(--rose, #d8a7a0);
        }
        .lpm-ft4-dark-foot {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .lpm-ft4-bottom-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .lpm-ft4-socials {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .lpm-ft4-soc-btn {
          width: 36px;
          height: 36px;
          border-radius: 0;
          display: grid;
          place-items: center;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: rgba(248, 244, 241, 0.9);
          transition: background-color .26s var(--ease, ease), color .26s, border-color .26s, transform .26s var(--ease, ease);
        }
        .lpm-ft4-soc-btn:hover {
          background: var(--accent, #aa4e2c);
          color: #ffffff;
          border-color: var(--accent, #aa4e2c);
          transform: translateY(-2px);
        }
        .lpm-ft4-copy {
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 10.5px;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: rgba(248, 244, 241, 0.56);
        }

        /* Right White Editorial Card (Zero-Radius Grid) */
        .lpm-ft4-light {
          border-radius: 0;
          background: #ffffff;
          border: 1px solid rgba(53, 49, 43, 0.14);
          padding: clamp(24px, 3.2vw, 44px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 36px;
          min-height: 480px;
        }
        .lpm-ft4-cols {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(18px, 2.2vw, 32px);
        }
        .lpm-ft4-col h4 {
          font-family: var(--display, 'Clash Display', sans-serif);
          font-weight: 500;
          font-size: 16px;
          letter-spacing: .02em;
          color: var(--ink, #35312b);
          padding-bottom: 12px;
          margin-bottom: 14px;
          border-bottom: 1.5px solid rgba(170, 78, 44, 0.36);
        }
        .lpm-ft4-col ul {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .lpm-ft4-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13.5px;
          color: var(--mid, #737b86);
          text-align: left;
          padding: 4px 0;
          transition: color .2s, transform .2s var(--ease, ease);
        }
        .lpm-ft4-link svg {
          width: 12px;
          height: 12px;
          color: var(--accent, #aa4e2c);
          opacity: 0;
          transform: translate(-3px, 2px);
          transition: opacity .2s, transform .2s var(--ease, ease);
        }
        .lpm-ft4-link:hover {
          color: var(--ink, #35312b);
          transform: translateX(3px);
        }
        .lpm-ft4-link:hover svg {
          opacity: 0.75;
          transform: translate(0, 0);
        }

        /* Newsletter + Back to Top Row */
        .lpm-ft4-bottom-bar {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          padding-top: 26px;
          border-top: 1px solid var(--line, #e6ebf0);
        }
        .lpm-ft4-news {
          flex: 1;
          min-width: min(100%, 340px);
          max-width: 480px;
        }
        .lpm-ft4-news-title {
          font-family: var(--display, 'Clash Display', sans-serif);
          font-weight: 500;
          font-size: 20px;
          letter-spacing: .02em;
          color: var(--ink, #35312b);
        }
        .lpm-ft4-news-sub {
          margin-top: 4px;
          font-size: 13px;
          color: var(--accent, #aa4e2c);
        }
        .lpm-ft4-form {
          display: flex;
          gap: 10px;
          margin-top: 14px;
        }
        .lpm-ft4-input {
          flex: 1;
          min-width: 0;
          height: 44px;
          padding: 0 15px;
          border-radius: 0;
          border: 1px solid rgba(53, 49, 43, 0.22);
          background: var(--rail, #f8f4f1);
          color: var(--ink, #35312b);
          font-size: 13.5px;
          outline: none;
          transition: border-color .2s, background-color .2s;
        }
        .lpm-ft4-input:focus {
          border-color: var(--secondary, #35312b);
          background: #ffffff;
        }
        .lpm-ft4-input::placeholder {
          color: var(--dim, #a4adb8);
        }
        .lpm-ft4-status {
          margin-top: 8px;
          min-height: 16px;
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 10.5px;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: #245c43;
        }

        @media (max-width: 1040px) {
          .lpm-ft4-grid {
            grid-template-columns: 1fr;
          }
          .lpm-ft4-dark,
          .lpm-ft4-light {
            min-height: auto;
          }
        }
        @media (max-width: 720px) {
          .lpm-ft4-cols {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px 16px;
          }
          .lpm-ft4-meta-split {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
        @media (max-width: 480px) {
          .lpm-ft4-form {
            flex-direction: column;
          }
          .lpm-ft4-form .lpm-ui-btn {
            width: 100%;
          }
        }
      `}</style>

      <motion.div
        className="lpm-ft4-wrap"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={containerVariants}
      >
        <div className="lpm-ft4-grid">
          {/* Left Dark Signature Card */}
          <motion.div className="lpm-ft4-dark" variants={cardVariants}>
            <div className="lpm-ft4-top">
              <div className="lpm-ft4-brand-row">
                <a
                  href="/#runway"
                  className="lpm-ft4-brand"
                  onClick={onBrandClick}
                >
                  {brandName}
                </a>
                <span className="lpm-ft4-pill">{kicker}</span>
              </div>
              <p className="lpm-ft4-statement">{statement}</p>
            </div>

            <div className="lpm-ft4-dark-foot">
              <div className="lpm-ft4-boutique-card">
                <div className="lpm-ft4-meta-block">
                  <span className="lpm-ft4-meta-label">
                    <MapPin size={11} aria-hidden="true" />
                    Flagship Boutique
                  </span>
                  <div className="lpm-ft4-address-row">
                    <p className="lpm-ft4-address">{address}</p>
                    {mapUrl && (
                      <a
                        href={mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="lpm-ui-btn lpm-ui-btn--on-dark lpm-ui-btn--sm"
                      >
                        <span>Directions</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lpm-ft4-meta-split">
                  <div className="lpm-ft4-meta-block">
                    <span className="lpm-ft4-meta-label">
                      <Clock size={11} aria-hidden="true" />
                      Store Hours
                    </span>
                    <div className="lpm-ft4-timings">
                      {timings.map((t) => (
                        <div key={t.days} className="lpm-ft4-timing-row">
                          <span>{t.days}</span>
                          <b>{t.time}</b>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lpm-ft4-meta-block">
                    <span className="lpm-ft4-meta-label">
                      <Phone size={11} aria-hidden="true" />
                      Concierge
                    </span>
                    <div className="lpm-ft4-contact-list">
                      {phone && (
                        <a
                          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                          className="lpm-ft4-contact-link"
                        >
                          {phone}
                        </a>
                      )}
                      {contactEmail && (
                        <a
                          href={`mailto:${contactEmail}`}
                          className="lpm-ft4-contact-link"
                        >
                          {contactEmail}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lpm-ft4-bottom-meta">
                <div className="lpm-ft4-socials" aria-label="Social channels">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="lpm-ft4-soc-btn"
                    aria-label="Instagram"
                  >
                    <Instagram size={14} />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="lpm-ft4-soc-btn"
                    aria-label="X"
                  >
                    <Twitter size={14} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="lpm-ft4-soc-btn"
                    aria-label="YouTube"
                  >
                    <Youtube size={14} />
                  </a>
                  {contactEmail && (
                    <a
                      href={`mailto:${contactEmail}`}
                      className="lpm-ft4-soc-btn"
                      aria-label="Email Atelier"
                    >
                      <Mail size={14} />
                    </a>
                  )}
                </div>

                <p className="lpm-ft4-copy">{copyright}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Light Navigation & Dispatch Card */}
          <motion.div className="lpm-ft4-light" variants={cardVariants}>
            <div className="lpm-ft4-cols">
              {columns.map((col) => (
                <div key={col.title} className="lpm-ft4-col">
                  <h4>{col.title}</h4>
                  <ul>
                    {col.links.map((item) => (
                      <li key={item.label}>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="lpm-ft4-link"
                            onClick={(e) => {
                              if (item.onClick) {
                                e.preventDefault();
                                item.onClick();
                              }
                            }}
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="lpm-ft4-link"
                            onClick={item.onClick}
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight aria-hidden="true" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lpm-ft4-bottom-bar">
              <div className="lpm-ft4-news">
                <h4 className="lpm-ft4-news-title">Private Dispatch</h4>
                <p className="lpm-ft4-news-sub">
                  Seasonal lookbooks, private trunk shows &amp; runway invitations.
                </p>
                <form className="lpm-ft4-form" onSubmit={handleNewsletter}>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                    aria-label="Email address for private dispatch"
                    className="lpm-ft4-input"
                  />
                  <button type="submit" className="lpm-ui-btn">
                    <span>Submit</span>
                  </button>
                </form>
                {statusMsg && (
                  <p className="lpm-ft4-status" role="status" aria-live="polite">
                    {statusMsg}
                  </p>
                )}
              </div>

              <a
                href="/#runway"
                className="lpm-ui-btn lpm-ui-btn--outline lpm-ui-btn--sm"
                onClick={onBackToTop}
              >
                <span>Back to Top</span>
                <ArrowUp size={12} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}

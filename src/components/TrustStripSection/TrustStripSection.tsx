import { motion, type Variants } from 'motion/react';
import { ArrowUpRight, MessageCircle, Scissors, ShieldCheck, Truck } from 'lucide-react';
import fabricBg from '../../assets/images/atelier-fabric-bg.jpg';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SERVICE_PILLARS = [
  {
    code: '01',
    icon: Scissors,
    title: 'Custom Tailoring',
    detail: 'Made-to-measure fitting & complimentary boutique alterations.',
  },
  {
    code: '02',
    icon: MessageCircle,
    title: 'Styling Concierge',
    detail: 'Private WhatsApp & video call consultations on +91 63769 88942.',
    href: 'https://wa.me/916376988942',
    ctaLabel: 'Book Consult',
  },
  {
    code: '03',
    icon: Truck,
    title: 'Pan-India Express',
    detail: 'Insured doorstep delivery from our Kota flagship.',
  },
  {
    code: '04',
    icon: ShieldCheck,
    title: 'Hand-Finished Craft',
    detail: 'Small-batch festive & bridal silhouettes inspected by hand.',
  },
];

export default function TrustStripSection() {
  const reducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: reducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: reducedMotion ? { duration: 0 } : { staggerChildren: 0.08, delayChildren: 0.04 },
    },
  };

  const itemVariants: Variants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reducedMotion ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      className="lpm-trust-sec"
      style={{ backgroundImage: `url(${fabricBg})` }}
      aria-label="Maison service assurances"
    >
      <style>{`
        .lpm-trust-sec {
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(53, 49, 43, 0.14);
          border-bottom: 1px solid rgba(53, 49, 43, 0.14);
          padding: clamp(34px, 4.5vw, 64px) clamp(16px, 4vw, 56px);
          background-color: var(--ice, #f2ece7);
          background-size: cover;
          background-position: center;
          isolation: isolate;
        }
        .lpm-trust-sec::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(
            180deg,
            rgba(53, 49, 43, 0.08) 0%,
            rgba(53, 49, 43, 0.02) 50%,
            rgba(53, 49, 43, 0.1) 100%
          );
          pointer-events: none;
        }
        .lpm-trust-grid {
          position: relative;
          z-index: 1;
          max-width: 1660px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 0;
          background: rgba(38, 34, 29, 0.78);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 22px 54px -20px rgba(24, 20, 16, 0.45);
        }
        .lpm-trust-card {
          position: relative;
          overflow: hidden;
          border-radius: 0;
          padding: clamp(24px, 2.8vw, 36px);
          border-top: 2px solid var(--accent, #aa4e2c);
          border-right: 1px solid rgba(255, 255, 255, 0.12);
          background: transparent;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 22px;
          transition: background-color .28s var(--ease, ease);
        }
        .lpm-trust-card:last-child {
          border-right: 0;
        }
        .lpm-trust-card:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .lpm-trust-top {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 10px;
        }
        .lpm-trust-icon {
          width: 36px;
          height: 36px;
          border-radius: 0;
          display: grid;
          place-items: center;
          background: var(--accent, #aa4e2c);
          color: #ffffff;
          flex: none;
        }
        .lpm-trust-code {
          position: absolute;
          top: -16px;
          right: -14px;
          z-index: 0;
          font-family: var(--display, 'Clash Display', sans-serif);
          font-weight: 700;
          font-size: clamp(60px, 5.4vw, 86px);
          line-height: 0.85;
          letter-spacing: 0.04em;
          transform: scaleX(1.1);
          transform-origin: right top;
          color: rgb(230 157 128 / 13%);
          pointer-events: none;
          user-select: none;
          transition: color .28s var(--ease, ease);
        }
        .lpm-trust-card:hover .lpm-trust-code {
          color: rgba(230, 157, 128, 0.42);
        }
        .lpm-trust-body {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          flex: 1;
        }
        .lpm-trust-title {
          font-family: var(--display, 'Clash Display', sans-serif);
          font-weight: 500;
          font-size: 19px;
          letter-spacing: .02em;
          color: #ffffff;
        }
        .lpm-trust-desc {
          font-size: 13.5px;
          line-height: 1.62;
          color: rgba(248, 244, 241, 0.84);
        }
        .lpm-trust-action {
          margin-top: 10px;
          width: fit-content;
        }
        @media (max-width: 1024px) {
          .lpm-trust-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .lpm-trust-card {
            border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          }
          .lpm-trust-card:nth-child(2n) {
            border-right: 0;
          }
          .lpm-trust-card:nth-last-child(-n+2) {
            border-bottom: 0;
          }
        }
        @media (max-width: 560px) {
          .lpm-trust-grid {
            grid-template-columns: 1fr;
          }
          .lpm-trust-card {
            border-right: 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          }
          .lpm-trust-card:last-child {
            border-bottom: 0;
          }
        }
      `}</style>

      <motion.div
        className="lpm-trust-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
      >
        {SERVICE_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className="lpm-trust-card"
              variants={itemVariants}
            >
              <span className="lpm-trust-code" aria-hidden="true">
                {item.code}
              </span>
              <div className="lpm-trust-top">
                <span className="lpm-trust-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
              </div>
              <div className="lpm-trust-body">
                <h3 className="lpm-trust-title">{item.title}</h3>
                <p className="lpm-trust-desc">{item.detail}</p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="lpm-ui-btn lpm-ui-btn--on-dark lpm-ui-btn--sm lpm-trust-action"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

import * as React from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'motion/react';
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import atelierVideo from '../../assets/videos/clean_Designer_making_couture_dress_2ec46144_1080p.mp4';
import atelierPoster from '../../assets/images/couture_film_poster.jpg';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function AtelierStorySection() {
  const reducedMotion = useReducedMotion();
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(!reducedMotion);
  const [isMuted, setIsMuted] = React.useState(true);
  const [progress, setProgress] = React.useState(0);
  const userPausedRef = React.useRef(false);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPausedRef.current) {
            video
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const panelVariants: Variants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reducedMotion ? { duration: 0 } : { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      className="lpm-split-sec"
      id="atelier"
      aria-labelledby="atelierHeading"
    >
      <style>{`
        .lpm-split-sec {
          width: 100%;
          border-top: 1px solid var(--line, #e6ebf0);
          background: #ffffff;
          overflow: hidden;
        }
        .lpm-split-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          min-height: clamp(540px, 76svh, 780px);
          width: 100%;
        }

        /* Left 50%: Full-Bleed Edge-to-Edge Video */
        .lpm-split-media {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 440px;
          background: #1c1916;
          overflow: hidden;
          border-radius: 0;
        }
        .lpm-split-video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .lpm-split-hud {
          position: absolute;
          inset: auto 0 0 0;
          padding: 28px 24px 18px;
          background: linear-gradient(transparent, rgba(22, 19, 16, 0.72));
          display: flex;
          flex-direction: column;
          gap: 10px;
          pointer-events: none;
        }
        .lpm-split-hud-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .lpm-split-caption {
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 11px;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.92);
        }
        .lpm-split-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          pointer-events: auto;
        }
        .lpm-split-ctrl-btn {
          width: 36px;
          height: 36px;
          border-radius: 0;
          display: grid;
          place-items: center;
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid rgba(53, 49, 43, 0.22);
          color: var(--secondary, #35312b);
          transition: transform .26s var(--ease, ease), background-color .26s, color .26s;
        }
        .lpm-split-ctrl-btn:hover {
          transform: translateY(-2px);
          background: var(--accent, #aa4e2c);
          border-color: var(--accent, #aa4e2c);
          color: #ffffff;
        }
        .lpm-split-progress-track {
          width: 100%;
          height: 2px;
          border-radius: 0;
          background: rgba(255, 255, 255, 0.24);
          overflow: hidden;
        }
        .lpm-split-progress-fill {
          height: 100%;
          background: var(--accent, #aa4e2c);
          transition: width .2s linear;
        }

        /* Right 50%: Centered Editorial Panel */
        .lpm-split-content-pane {
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(40px, 6vw, 84px) clamp(24px, 5vw, 72px);
          border-left: 1px solid var(--line, #e6ebf0);
        }
        .lpm-split-inner {
          width: 100%;
          max-width: 440px;
          display: flex;
          flex-direction: column;
        }
        .lpm-split-kicker {
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 11.5px;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: var(--accent, #aa4e2c);
        }
        .lpm-split-title {
          font-family: var(--display, 'Clash Display', sans-serif);
          font-weight: 500;
          font-size: clamp(28px, 3vw, 42px);
          line-height: 1.1;
          letter-spacing: .015em;
          color: var(--ink, #35312b);
          margin-top: 12px;
          text-wrap: balance;
        }
        .lpm-split-lead {
          margin-top: 14px;
          font-size: 14.5px;
          line-height: 1.7;
          color: var(--mid, #737b86);
        }
        .lpm-split-details {
          margin-top: 24px;
          border-top: 1px solid var(--line, #e6ebf0);
        }
        .lpm-split-detail-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0;
          border-bottom: 1px solid var(--line, #e6ebf0);
          font-size: 13px;
        }
        .lpm-split-detail-row span {
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 11px;
          letter-spacing: .11em;
          text-transform: uppercase;
          color: var(--accent, #aa4e2c);
        }
        .lpm-split-detail-row strong {
          font-weight: 500;
          color: var(--ink, #35312b);
          text-align: right;
        }
        .lpm-split-primary-wrap {
          margin-top: 26px;
        }
        .lpm-split-primary-btn {
          width: 100%;
        }
        .lpm-split-divider {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 20px 0;
          font-family: var(--mono-wide, 'Ranade', sans-serif);
          font-size: 11px;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: var(--dim, #a4adb8);
        }
        .lpm-split-divider::before,
        .lpm-split-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: var(--line, #e6ebf0);
        }
        .lpm-split-secondary-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .lpm-split-secondary-btn {
          width: 100%;
          padding: 0 12px;
        }

        @media (max-width: 900px) {
          .lpm-split-grid {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .lpm-split-media {
            aspect-ratio: 16 / 11;
            min-height: 300px;
          }
          .lpm-split-content-pane {
            border-left: 0;
            border-top: 1px solid var(--line, #e6ebf0);
          }
        }
        @media (max-width: 480px) {
          .lpm-split-secondary-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="lpm-split-grid">
        {/* Left: Full-bleed edge-to-edge Atelier Video */}
        <div className="lpm-split-media">
          <video
            ref={videoRef}
            className="lpm-split-video"
            width={1280}
            height={720}
            src={atelierVideo}
            poster={atelierPoster}
            preload="metadata"
            muted
            loop
            playsInline
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration) setProgress((v.currentTime / v.duration) * 100);
            }}
            {...({ loading: 'lazy' } as Record<string, string>)}
            aria-label="Label PJ Mittal atelier craftsmanship film"
          />
          <div className="lpm-split-hud">
            <div className="lpm-split-hud-row">
              <span className="lpm-split-caption">
                Craftsmanship Film &middot; Kota Flagship
              </span>
              <div className="lpm-split-controls">
                <button
                  type="button"
                  className="lpm-split-ctrl-btn"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute atelier film' : 'Mute atelier film'}
                >
                  {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </button>
                <button
                  type="button"
                  className="lpm-split-ctrl-btn"
                  onClick={togglePlayback}
                  aria-label={isPlaying ? 'Pause atelier film' : 'Play atelier film'}
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                </button>
              </div>
            </div>
            <div className="lpm-split-progress-track" aria-hidden="true">
              <div
                className="lpm-split-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Centered Editorial Content Block */}
        <motion.div
          className="lpm-split-content-pane"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={panelVariants}
        >
          <div className="lpm-split-inner">
            <span className="lpm-split-kicker">
              Atelier &middot; Kota Flagship
            </span>
            <h2 className="lpm-split-title" id="atelierHeading">
              Inside the Label PJ Mittal Atelier
            </h2>
            <p className="lpm-split-lead">
              Every silhouette is drafted, hand-draped, and finished in small batches — uniting heirloom Indian needlework with clean architectural proportion.
            </p>

            <div className="lpm-split-details">
              <div className="lpm-split-detail-row">
                <span>Craftsmanship</span>
                <strong>Hand-Draped Silk &amp; Zardozi</strong>
              </div>
              <div className="lpm-split-detail-row">
                <span>Bespoke Fit</span>
                <strong>Made-to-Measure Tailoring</strong>
              </div>
              <div className="lpm-split-detail-row">
                <span>Boutique</span>
                <strong>Rampura Bazar, Kota</strong>
              </div>
            </div>

            <div className="lpm-split-primary-wrap">
              <Link to="/products" className="lpm-ui-btn lpm-split-primary-btn">
                <span>Explore Collection</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="lpm-split-divider" aria-hidden="true">
              or
            </div>

            <div className="lpm-split-secondary-grid">
              <a
                href="https://share.google/3DT9VuwuhGB2oaKO0"
                target="_blank"
                rel="noreferrer"
                className="lpm-ui-btn lpm-ui-btn--outline lpm-split-secondary-btn"
              >
                <MapPin size={13} aria-hidden="true" />
                <span>Visit Boutique</span>
              </a>
              <a
                href="https://wa.me/916376988942"
                target="_blank"
                rel="noreferrer"
                className="lpm-ui-btn lpm-ui-btn--outline lpm-split-secondary-btn"
              >
                <MessageCircle size={13} aria-hidden="true" />
                <span>Book Consult</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from "react";

const technologies = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Flutter",
  "JavaScript",
  "Node.js",
  "PHP",
  "Python",
  "Supabase",
  "PostgreSQL",
  "Firebase",
];

export default function TechnologyMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  // Rendered twice so the loop is seamless (translateX -50%).
  const renderItems = (hidden: boolean) =>
    technologies.map((name) => (
      <li
        className="tm-item"
        key={`${hidden ? "b" : "a"}-${name}`}
        aria-hidden={hidden}
      >
        <span className="tm-name">{name}</span>
        <svg className="tm-spark" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" />
        </svg>
      </li>
    ));

  return (
    <section className="tm-stage" aria-label="Technologies we build with">
      <style>{`
        .tm-stage {
          --teal: #14b8a6;        /* AdaneTech teal: change this one value */
          --teal-deep: #0f4c47;   /* text */
          --teal-mid: #7fd8cc;    /* back ribbon */
          --teal-soft: #e6f7f4;   /* front ribbon */
          --teal-line: #b4e6de;

          position: relative;
          width: 100%;
          padding: 34px 0;
          overflow: hidden;
        }

        /* Back ribbon: a stronger teal, tilted one way */
        .tm-back {
          position: absolute;
          left: -3%;
          right: -3%;
          top: 50%;
          height: 88px;
          transform: translateY(-50%) rotate(1.6deg);
          background: linear-gradient(90deg, var(--teal-mid), var(--teal));
        }

        /* Front ribbon: light teal, tilted the other way */
        .tm-band {
          position: relative;
          left: -3%;
          width: 106%;
          height: 88px;
          display: flex;
          align-items: center;
          transform: rotate(-1deg);
          background: linear-gradient(100deg, #f1fbf9, var(--teal-soft) 55%, #d6f2ed);
          border-top: 1px solid var(--teal-line);
          border-bottom: 1px solid var(--teal-line);
          box-shadow: 0 10px 28px color-mix(in srgb, var(--teal) 22%, transparent);
        }

        .tm-viewport {
          flex: 1;
          min-width: 0;
          -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 6%, #000 88%, transparent 100%);
                  mask-image: linear-gradient(90deg, transparent 0, #000 6%, #000 88%, transparent 100%);
        }

        .tm-track {
          display: flex;
          align-items: center;
          width: max-content;
          margin: 0;
          padding: 0;
          list-style: none;
          animation: tm-scroll 40s linear infinite;
          will-change: transform;
        }

        .tm-track[data-paused="true"],
        .tm-stage:hover .tm-track {
          animation-play-state: paused;
        }

        .tm-item {
          display: flex;
          align-items: center;
          gap: 30px;
          flex-shrink: 0;
          padding-right: 30px; /* padding, not gap, so the loop has no seam */
        }

        .tm-name {
          color: var(--teal-deep);
          font-size: 23px;
          font-weight: 700;
          letter-spacing: -0.5px;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .tm-item:hover .tm-name { color: var(--teal); }

        .tm-spark {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
          fill: var(--teal);
        }

        /* Pause control sits on top, not tilted */
        .tm-control {
          position: absolute;
          z-index: 2;
          top: 50%;
          right: 18px;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1.5px solid var(--teal);
          background: #fff;
          color: var(--teal-deep);
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .tm-control:hover {
          background: var(--teal);
          color: #fff;
        }

        .tm-control:focus-visible {
          outline: 2px solid var(--teal-deep);
          outline-offset: 3px;
        }

        .tm-control svg { width: 16px; height: 16px; }

        @keyframes tm-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
          .tm-stage { padding: 26px 0; }
          .tm-back, .tm-band { height: 68px; }
          .tm-item { gap: 20px; padding-right: 20px; }
          .tm-name { font-size: 18px; }
          .tm-spark { width: 13px; height: 13px; }
          .tm-control { width: 34px; height: 34px; right: 12px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .tm-track { animation: none; }
          .tm-viewport { overflow-x: auto; }
        }
      `}</style>

      <div className="tm-back" aria-hidden="true" />

      <div className="tm-band">
        <div className="tm-viewport">
          <ul className="tm-track" data-paused={isPaused}>
            {renderItems(false)}
            {renderItems(true)}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="tm-control"
        onClick={() => setIsPaused((p) => !p)}
        aria-label={isPaused ? "Resume scrolling" : "Pause scrolling"}
      >
        {isPaused ? (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 6v12M15 6v12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </section>
  );
}
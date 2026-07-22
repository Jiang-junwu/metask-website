"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { WorkstationHero } from "./WorkstationHero";

const titleLines = ["企业工作的", "智能中枢。"];

function rangeProgress(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

export function OpeningSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const [titleActive, setTitleActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setProgress(value);
    setTitleActive(value >= 0.39);
  });

  const sceneFade = rangeProgress(progress, 0.2, 0.43);
  const sceneTransform = rangeProgress(progress, 0.24, 0.46);
  const titleLayerProgress = rangeProgress(progress, 0.2, 0.43);
  const titleEntrance = rangeProgress(progress, 0.3, 0.43);
  const titleLift = rangeProgress(progress, 0.33, 0.5);

  let characterIndex = 0;

  return (
    <section className="opening-sequence" id="top" ref={sectionRef} aria-label="Metask 品牌开场">
      <div className="opening-sticky">
        <div
          className="opening-workstation-layer"
          style={{
            opacity: 1 - sceneFade,
            transform: `translateY(${-28 * sceneTransform}px) scale(${1 - 0.035 * sceneTransform})`,
          }}
        >
          <WorkstationHero />
        </div>

        <div
          className={`opening-title-layer${titleActive ? " is-active" : ""}`}
          style={{ opacity: titleLayerProgress }}
        >
          <h1
            className="opening-title"
            aria-label="企业工作的智能中枢。"
            style={{ opacity: titleEntrance, transform: `translateY(${48 * (1 - titleLift)}px)` }}
          >
            {titleLines.map((line, lineIndex) => (
              <span className={`opening-title-line${lineIndex === 1 ? " opening-title-accent" : ""}`} key={line}>
                {Array.from(line).map((character) => {
                  const index = characterIndex++;
                  return (
                    <span
                      className="opening-title-char"
                      style={{ "--char-index": index } as React.CSSProperties}
                      aria-hidden="true"
                      key={`${character}-${index}`}
                    >
                      {character}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
          <div className="opening-scroll-cue" aria-hidden="true">
            <span />
            <small>继续探索</small>
          </div>
        </div>
      </div>
    </section>
  );
}

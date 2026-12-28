'use client';

import { CSSProperties, useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { ENTRANCE_REVEAL_EVENT, ENTRANCE_REVEAL_MS } from './useEntranceReveal';
import styles from './SiteEntrance.module.css';

const LINES = ['Alireza', 'Jalili'];
const FALLBACK_MS = 2600;
const SKIP_FALLBACK_MS = 500;

function Wordmark() {
  let index = 0;

  return (
    <div className={styles.lockup}>
      <div className={styles.name}>
        {LINES.map((line, lineIndex) => (
          <span className={styles.line} key={line}>
            {Array.from(line).map((char, charIndex) => (
              <span className={styles.charMask} key={charIndex}>
                <span
                  className={styles.char}
                  style={{ '--i': index++ } as CSSProperties}
                >
                  {char}
                </span>
              </span>
            ))}
            {lineIndex === LINES.length - 1 && (
              <span className={styles.charMask}>
                <span
                  className={`${styles.char} ${styles.dot}`}
                  style={{ '--i': index++ } as CSSProperties}
                >
                  .
                </span>
              </span>
            )}
          </span>
        ))}
      </div>
      <span className={styles.role}>Frontend Developer</span>
    </div>
  );
}

export default function SiteEntrance() {
  const stageRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // Hold Lenis while the stage is up, including when it becomes available after hydration.
  useEffect(() => {
    if (!lenis || !document.documentElement.dataset.entrance) return;

    lenis.stop();
    return () => lenis.start();
  }, [lenis]);

  useEffect(() => {
    const root = document.documentElement;
    const stage = stageRef.current;
    if (!root.dataset.entrance || !stage) return;

    let finished = false;
    let revealed = false;
    let skipFallback: number | undefined;
    const fallback = window.setTimeout(finish, FALLBACK_MS);
    // Align with the CSS curtain: it may already be partway through its 1.35s delay by hydration.
    const panelAnimation = leftPanelRef.current?.getAnimations()[0];
    const elapsed = typeof panelAnimation?.currentTime === 'number' ? panelAnimation.currentTime : 0;
    const revealTimer = window.setTimeout(reveal, Math.max(0, ENTRANCE_REVEAL_MS - elapsed));

    // Page-load animations wait for this so they play as the curtain opens, not behind it.
    function reveal() {
      if (revealed) return;
      revealed = true;
      window.clearTimeout(revealTimer);
      root.dataset.entranceReveal = '1';
      window.dispatchEvent(new Event(ENTRANCE_REVEAL_EVENT));
    }

    function finish() {
      if (finished) return;
      reveal();
      finished = true;
      window.clearTimeout(fallback);
      window.clearTimeout(skipFallback);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      stage?.removeEventListener('animationend', onAnimationEnd);
      stage?.removeEventListener('animationstart', onAnimationStart);
      root.removeAttribute('data-entrance');
      root.removeAttribute('data-entrance-reveal');
      lenisRef.current?.start();
    }

    function skip() {
      if (finished || root.dataset.entrance !== 'pending') return;
      root.dataset.entrance = 'skipping';
      reveal();
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      skipFallback = window.setTimeout(finish, SKIP_FALLBACK_MS);
    }

    function onAnimationEnd(event: AnimationEvent) {
      if (event.target === leftPanelRef.current) finish();
    }

    function onAnimationStart(event: AnimationEvent) {
      if (event.target === leftPanelRef.current) reveal();
    }

    stage.addEventListener('animationend', onAnimationEnd);
    stage.addEventListener('animationstart', onAnimationStart);
    window.addEventListener('pointerdown', skip, { passive: true });
    window.addEventListener('keydown', skip);
    window.addEventListener('wheel', skip, { passive: true });

    return () => {
      window.clearTimeout(fallback);
      window.clearTimeout(revealTimer);
      window.clearTimeout(skipFallback);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      stage.removeEventListener('animationend', onAnimationEnd);
      stage.removeEventListener('animationstart', onAnimationStart);
    };
  }, []);

  return (
    <div className={styles.stage} ref={stageRef} aria-hidden="true">
      <div className={`${styles.panel} ${styles.panelLeft}`} ref={leftPanelRef}>
        <div className={styles.panelInner}>
          <Wordmark />
        </div>
      </div>
      <div className={`${styles.panel} ${styles.panelRight}`}>
        <div className={styles.panelInner}>
          <Wordmark />
        </div>
      </div>
      <div className={styles.seam} />
    </div>
  );
}

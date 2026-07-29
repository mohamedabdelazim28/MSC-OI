"use client";
import "./TeamCards.css";
import { teamMembers } from "./teamMembers.js";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TeamCards() {
  const stickyRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileRef = useRef(null);
  const mobileHeaderRef = useRef(null);
  const mobileCardsRef = useRef([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1000px)", () => {
        let scrollTriggerInstance = null;

        const stickySection = stickyRef.current;
        const stickyHeader = headerRef.current;
        const cards = cardsRef.current;

        if (!stickySection || !stickyHeader || !cards || cards.length === 0) {
          return () => {};
        }

        let stickyHeight = 0;
        let maxTranslate = 0;
        let cardWidth = 325;
        let cardHeight = 500;
        let viewportWidth = window.innerWidth;
        let viewportHeight = window.innerHeight;
        let cardStartX = 25;
        let cardEndX = -650;

        const measure = () => {
          stickyHeight = window.innerHeight * 5;
          const headerWidth = stickyHeader ? stickyHeader.offsetWidth : 0;
          maxTranslate = Math.max(0, headerWidth - window.innerWidth);
          viewportWidth = window.innerWidth;
          viewportHeight = window.innerHeight;
          if (cards && cards.length > 0 && cards[0]) {
            const cardRect = cards[0].getBoundingClientRect();
            cardWidth = cardRect.width || 325;
            cardHeight = cardRect.height || 500;
          }

          const standardViewportWidth = 1920;
          const standardEndXPercent = -650;
          const standardTravelPixels = Math.abs(
            (standardEndXPercent / 100) * cardWidth
          );

          const viewportScale = viewportWidth / standardViewportWidth;
          const requiredTravelPixels =
            standardTravelPixels * 1.25 * Math.max(1, viewportScale);

          cardStartX = 25;
          cardEndX = -(requiredTravelPixels / cardWidth) * 100;
        };
        measure();

        const transforms = [
          [
            [10, 50, -10, 10],
            [20, -10, -45, 20],
          ],
          [
            [0, 47.5, -10, 15],
            [-25, 15, -45, 30],
          ],
          [
            [0, 52.5, -10, 5],
            [15, -5, -40, 60],
          ],
          [
            [0, 50, 30, -80],
            [20, -10, 60, 5],
          ],
          [
            [0, 55, -15, 30],
            [25, -15, 60, 95],
          ],
        ];

        scrollTriggerInstance = ScrollTrigger.create({
          trigger: stickySection,
          start: "top top",
          end: () => `+=${stickyHeight}px`,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            const progress = self.progress;

            const translateX = -progress * maxTranslate;
            gsap.set(stickyHeader, { x: translateX });

            cards.forEach((card, index) => {
              const delay = index * 0.1125;
              const cardProgress = Math.max(
                0,
                Math.min((progress - delay) * 2, 1)
              );

              if (cardProgress > 0) {
                const yPos = transforms[index][0];
                const rotations = transforms[index][1];

                const cardX = gsap.utils.interpolate(
                  cardStartX,
                  cardEndX,
                  cardProgress
                );

                const yProgress = cardProgress * 3;
                const yIndex = Math.min(Math.floor(yProgress), yPos.length - 2);
                const yInterpolation = yProgress - yIndex;
                const cardY = gsap.utils.interpolate(
                  yPos[yIndex],
                  yPos[yIndex + 1],
                  yInterpolation
                );

                const cardRotation = gsap.utils.interpolate(
                  rotations[yIndex],
                  rotations[yIndex + 1],
                  yInterpolation
                );

                gsap.set(card, {
                  xPercent: cardX,
                  yPercent: cardY,
                  rotation: cardRotation,
                  opacity: 1,
                });
              } else {
                gsap.set(card, { opacity: 0 });
              }
            });
          },
        });

        const onRefreshInit = () => measure();
        ScrollTrigger.addEventListener("refreshInit", onRefreshInit);

        const handleResize = () => {
          measure();
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", handleResize, { passive: true });

        ScrollTrigger.refresh();

        return () => {
          if (scrollTriggerInstance) scrollTriggerInstance.kill();
          ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
          window.removeEventListener("resize", handleResize);
        };
      });

      mm.add("(max-width: 999px)", () => {
        const mobileSection = mobileRef.current;
        const mobileHeader = mobileHeaderRef.current;
        const mobileCards = mobileCardsRef.current.filter(Boolean);

        if (!mobileSection || !mobileHeader || mobileCards.length === 0) {
          return () => {};
        }

        const stickySection = stickyRef.current;
        const stickyHeader = headerRef.current;
        if (stickySection) gsap.set(stickySection, { clearProps: "all" });
        if (stickyHeader) gsap.set(stickyHeader, { clearProps: "all" });
        cardsRef.current.forEach((card) => {
          if (card) gsap.set(card, { clearProps: "all", opacity: 1 });
        });

        const mobileTransforms = [
          { startX: 126, endX: -310, y: 8, rotationStart: -5, rotationEnd: 4 },
          { startX: 232, endX: -204, y: 18, rotationStart: 4, rotationEnd: -5 },
          { startX: 338, endX: -98, y: 5, rotationStart: -3, rotationEnd: 5 },
          { startX: 444, endX: 8, y: 16, rotationStart: 5, rotationEnd: -4 },
          { startX: 550, endX: 114, y: 9, rotationStart: -5, rotationEnd: 3 },
        ];

        gsap.set(mobileHeader, { xPercent: -50, yPercent: -50 });
        mobileCards.forEach((card, index) => {
          const transform = mobileTransforms[index % mobileTransforms.length];
          gsap.set(card, {
            xPercent: transform.startX,
            yPercent: transform.y,
            rotation: transform.rotationStart,
            opacity: index === 0 ? 1 : 0.86,
          });
        });

        const trigger = ScrollTrigger.create({
          trigger: mobileSection,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 4.6)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            gsap.set(mobileHeader, {
              xPercent: -50,
              yPercent: -50,
              scale: gsap.utils.interpolate(1, 0.94, progress),
            });

            mobileCards.forEach((card, index) => {
              const transform = mobileTransforms[index % mobileTransforms.length];
              const cardProgress = progress;
              const xPercent = gsap.utils.interpolate(
                transform.startX,
                transform.endX,
                cardProgress
              );
              const rotation = gsap.utils.interpolate(
                transform.rotationStart,
                transform.rotationEnd,
                cardProgress
              );
              const yWave = Math.sin((cardProgress + index * 0.18) * Math.PI) * 5;

              gsap.set(card, {
                xPercent,
                yPercent: transform.y + yWave,
                rotation,
                opacity: 1,
              });
            });
          },
        });

        ScrollTrigger.refresh();

        const refreshHandler = () => {
          ScrollTrigger.refresh();
        };

        window.addEventListener("orientationchange", refreshHandler);
        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad, { passive: true });

        return () => {
          trigger.kill();
          gsap.set([mobileHeader, ...mobileCards], { clearProps: "all" });
          window.removeEventListener("orientationchange", refreshHandler);
          window.removeEventListener("load", onLoad);
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: stickyRef }
  );

  return (
    <>
      {/* desktop animated section */}
      <section className="sticky team-desktop" ref={stickyRef}>
        <div className="sticky-header" ref={headerRef}>
          <h1>Minds at Work</h1>
        </div>
        {teamMembers.map((m, idx) => (
          <div
            className="card"
            id={m.id}
            key={m.id}
            ref={(el) => (cardsRef.current[idx] = el)}
          >
            <div className="card-img">
              <img src={m.img} alt={m.alt} />
            </div>
            <div className="card-content">
              <div className="card-title">
                <h2>{m.name}</h2>
              </div>
              <div className="card-description">
                <p>{m.description}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* mobile animated section */}
      <section className="team-mobile" ref={mobileRef}>
        <div className="mobile-header" ref={mobileHeaderRef}>
          <h1>Minds at Work</h1>
        </div>
        {teamMembers.map((m, idx) => (
          <div
            className="card"
            id={m.id}
            key={`m-${m.id}`}
            ref={(el) => (mobileCardsRef.current[idx] = el)}
          >
            <div className="card-img">
              <img src={m.img} alt={m.alt} />
            </div>
            <div className="card-content">
              <div className="card-title">
                <h2>{m.name}</h2>
              </div>
              <div className="card-description">
                <p>{m.description}</p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

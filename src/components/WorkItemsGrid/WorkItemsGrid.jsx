"use client";
import "./WorkItemsGrid.css";
import { useRef, useMemo, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useViewTransition } from "@/hooks/useViewTransition";
import {
  SiDocker,
  SiFigma,
  SiFlutter,
  SiFramer,
  SiKotlin,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiUnity
} from "react-icons/si";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MOBILE_BREAKPOINT = 768;

const trackToolMap = {
  Frontend: [
    { label: "React", Icon: SiReact },
    { label: "Next.js", Icon: SiNextdotjs },
    { label: "TypeScript", Icon: SiTypescript }
  ],
  Backend: [
    { label: "Node.js", Icon: SiNodedotjs },
    { label: "PostgreSQL", Icon: SiPostgresql },
    { label: "Supabase", Icon: SiSupabase }
  ],
  "Game Dev": [
    { label: "Unity", Icon: SiUnity },
    { label: "Three.js", Icon: SiThreedotjs },
    { label: "TypeScript", Icon: SiTypescript }
  ],
  "UI / UX": [
    { label: "Figma", Icon: SiFigma },
    { label: "Tailwind", Icon: SiTailwindcss },
    { label: "Framer", Icon: SiFramer }
  ],
  Mobile: [
    { label: "Flutter", Icon: SiFlutter },
    { label: "Kotlin", Icon: SiKotlin },
    { label: "Swift", Icon: SiSwift }
  ],
  "Cyber Security": [
    { label: "Linux", Icon: SiLinux },
    { label: "Docker", Icon: SiDocker },
    { label: "Python", Icon: SiPython }
  ],
  Cyber: [
    { label: "Linux", Icon: SiLinux },
    { label: "Docker", Icon: SiDocker },
    { label: "Python", Icon: SiPython }
  ]
};

const defaultItems = [
  {
    index: "01",
    name: "Frontend",
    href: "/courses/frontend-foundations",
    variant: "variant-1",
    previewDescription: "Learn the fundamentals of web development and build responsive interfaces with React, Next.js, and modern CSS.",
    images: [
      "/work/work_1_1.jpg",
      "/work/work_1_2.jpg",
      "/work/work_1_3.jpg",
    ],
  },
  {
    index: "02",
    name: "Backend",
    href: "/courses/backend-apis",
    variant: "variant-2",
    previewDescription: "Master server-side logic, database design, and robust API development using Node.js, PostgreSQL, and Supabase.",
    images: [
      "/work/work_2_1.jpg",
      "/work/work_2_2.jpg",
      "/work/work_2_3.jpg",
    ],
  },
  {
    index: "03",
    name: "Game Dev",
    href: "/courses/game-dev-starter",
    variant: "variant-2",
    previewDescription: "Create interactive 2D and 3D experiences, learn game physics, and script mechanics with Unity and C#.",
    images: [
      "/work/work_3_1.jpg",
      "/work/work_3_2.jpg",
      "/work/work_3_3.jpg",
    ],
  },
  {
    index: "04",
    name: "UI / UX",
    href: "/courses/ui-ux-starter",
    variant: "variant-3",
    previewDescription: "Design user-centered interfaces, craft beautiful prototypes, and understand user research with Figma and Framer.",
    images: [
      "/work/work_4_1.jpg",
      "/work/work_4_2.jpg",
      "/work/work_4_3.jpg",
    ],
  },
  {
    index: "05",
    name: "Mobile",
    href: "/courses/mobile-starter",
    variant: "variant-1",
    previewDescription: "Build cross-platform mobile applications from scratch using Flutter, Swift, and Kotlin.",
    images: [
      "/work/work_5_1.jpg",
      "/work/work_5_2.jpg",
      "/work/work_5_3.jpg",
    ],
  },
  {
    index: "06",
    name: "Cyber Security",
    href: "/courses/cyber-security-starter",
    variant: "variant-2",
    previewDescription: "Understand network vulnerabilities, learn ethical hacking, and secure systems using Linux and modern tools.",
    images: [
      "/work/work_6_1.jpg",
      "/work/work_6_2.jpg",
      "/work/work_6_3.jpg",
    ],
  },
];

const defaultPreviewContent = {
  eyebrow: "Pick your track",
  title: <>CHOOSE YOUR <span className="highlight">TRACK</span></>,
  description:
    "Hover a track to inspect its focus, then jump into normal or ranked play."
};

const WorkItemsGrid = ({
  items = defaultItems,
  stickyOnScroll = false,
  defaultPreview = defaultPreviewContent
}) => {
  const { navigateWithTransition } = useViewTransition();

  const stageRef = useRef(null);
  const workPageContainer = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const workItems = useMemo(() => items, [items]);
  const activeItem = activeIndex === null ? null : workItems[activeIndex];
  const previewContent = activeItem
    ? {
      eyebrow: activeItem.eyebrow || `Track ${activeItem.index}`,
      title: <>{activeItem.previewTitle || activeItem.name} <span className="highlight-bg">TRACK</span></>,
      description:
        activeItem.previewDescription ||
        "Select this arena to start solving and earning progress."
    }
    : {
      eyebrow: defaultPreview.eyebrow,
      title: <>CHOOSE YOUR <span className="highlight-bg">TRACK</span></>,
      description: defaultPreview.description
    };

  useGSAP(
    () => {
      const q = gsap.utils.selector(workPageContainer);
      const folders = q(".folder");
      const folderWrappers = q(".folder-wrapper");

      let isMobile = window.innerWidth < MOBILE_BREAKPOINT;

      const setInitialPositions = () => {
        gsap.set(folderWrappers, { y: isMobile ? 0 : 25 });
      };

      const mouseEnterHandlers = new Map();
      const mouseLeaveHandlers = new Map();

      folders.forEach((folder, index) => {
        const onEnter = () => {
          if (isMobile) return;

          setActiveIndex(index);
          folder.classList.add("is-active");

          folders.forEach((siblingFolder) => {
            if (siblingFolder !== folder) {
              siblingFolder.classList.add("disabled");
            }
          });

          gsap.to(folderWrappers[index], {
            y: 0,
            duration: 0.25,
            ease: "power3.out",
          });
        };

        const onLeave = () => {
          if (isMobile) return;

          setActiveIndex(null);
          folder.classList.remove("is-active");

          folders.forEach((siblingFolder) => {
            siblingFolder.classList.remove("disabled");
          });

          gsap.to(folderWrappers[index], {
            y: 25,
            duration: 0.25,
            ease: "power3.out",
          });
        };

        mouseEnterHandlers.set(folder, onEnter);
        mouseLeaveHandlers.set(folder, onLeave);
        folder.addEventListener("mouseenter", onEnter);
        folder.addEventListener("mouseleave", onLeave);
      });

      const handleResize = () => {
        const currentBreakpoint = window.innerWidth < MOBILE_BREAKPOINT;
        if (currentBreakpoint !== isMobile) {
          isMobile = currentBreakpoint;
          setInitialPositions();

          folders.forEach((folder) => {
            folder.classList.remove("disabled");
            folder.classList.remove("is-active");
          });
        }
      };

      window.addEventListener("resize", handleResize);
      setInitialPositions();

      return () => {
        window.removeEventListener("resize", handleResize);
        folders.forEach((folder) => {
          const onEnter = mouseEnterHandlers.get(folder);
          const onLeave = mouseLeaveHandlers.get(folder);
          if (onEnter) folder.removeEventListener("mouseenter", onEnter);
          if (onLeave) folder.removeEventListener("mouseleave", onLeave);
        });
      };
    },
    { scope: workPageContainer }
  );

  useGSAP(
    () => {
      if (!stickyOnScroll || !stageRef.current || !workPageContainer.current) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(`(min-width: ${MOBILE_BREAKPOINT}px)`, () => {
        const q = gsap.utils.selector(workPageContainer);
        const rows = q(".row");
        const copy = q(".folders-copy");

        const rowStartY = () => Math.max(96, window.innerHeight * 0.2);
        const rowEndY = (index) => [-28, -54, -78][index] ?? -48;

        gsap.set(rows, {
          y: (index) => rowStartY() - index * 34,
        });
        gsap.set(copy, { y: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.35)}`,
            pin: workPageContainer.current,
            pinSpacing: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onRefresh: () => {
              gsap.set(rows, {
                y: (index) => rowStartY() - index * 34,
              });
            },
          },
        });

        timeline
          .to(
            copy,
            {
              y: -18,
              duration: 0.35,
              ease: "none",
            },
            0
          )
          .to(
            rows,
            {
              y: (index) => rowEndY(index),
              duration: 1,
              ease: "none",
              stagger: 0.04,
            },
            0
          );

        ScrollTrigger.refresh();

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          gsap.set([...rows, ...copy], { clearProps: "transform" });
        };
      });

      mm.add(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, () => {
        const q = gsap.utils.selector(workPageContainer);
        const rows = q(".row");
        const copy = q(".folders-copy");

        gsap.set([...rows, ...copy], { clearProps: "transform" });

        const trigger = ScrollTrigger.getById("folders-scroll-trigger");
        if (trigger) trigger.kill();

        return () => {
          gsap.set([...rows, ...copy], { clearProps: "transform" });
        };
      });

      return () => {
        mm.revert();
      };
    },
    { dependencies: [stickyOnScroll] }
  );

  return (
    <div
      className={`folders-stage${stickyOnScroll ? " folders-stage--sticky" : ""}`}
      ref={stageRef}
    >
      <section className="folders" ref={workPageContainer}>
        <div className="folders-copy">
          <p className="sm">{previewContent.eyebrow}</p>
          <h2>{previewContent.title}</h2>
          <span>{previewContent.description}</span>
        </div>
        {[0, 1, 2].map((rowIndex) => (
          <div className="row" data-row={rowIndex + 1} key={`row-${rowIndex}`}>
            {workItems.slice(rowIndex * 2, rowIndex * 2 + 2).map((item) => (
              <a
                key={item.index}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  const trackQuery = item.name.toLowerCase().replace(/\s+/g, '-');
                  navigateWithTransition(`/apply?track=${trackQuery}`);
                }}
              >
                <div className={`folder ${item.variant}`}>
                  <div className="folder-preview">
                    {(trackToolMap[item.name] || []).map(({ label, Icon }, i) => (
                      <div
                        className="folder-preview-img folder-preview-tool"
                        key={`${item.index}-img-${i}`}
                      >
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="folder-wrapper">
                    <div className="folder-index">
                      <p>{item.index}</p>
                    </div>
                    <div className="folder-name">
                      <h1>{item.name}</h1>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
};

export default WorkItemsGrid;

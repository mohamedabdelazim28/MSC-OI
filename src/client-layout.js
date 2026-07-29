"use client";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis } from "lenis/react";
import Menu from "./components/Menu/Menu";
import ProductDock from "./components/ProductDock/ProductDock";
import { getProductRouteState } from "./components/ProductDock/productDockRoutes";

export default function ClientLayout({ children }) {
  const pageRef = useRef();
  const menuRef = useRef();
  const pathname = usePathname();

  const [isMobile, setIsMobile] = useState(false);
  const [menuState, setMenuState] = useState({
    isAnimating: false,
    isOpen: false,
  });
  const { isProductRoute } = getProductRouteState(pathname);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1000);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scrollSettings = isMobile
    ? {
        duration: 0.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: "vertical",
        gestureDirection: "vertical",
        smooth: true,
        smoothTouch: true,
        touchMultiplier: 1.5,
        infinite: false,
        lerp: 0.09,
        wheelMultiplier: 1,
        orientation: "vertical",
        smoothWheel: true,
        syncTouch: true,
      }
    : {
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: "vertical",
        gestureDirection: "vertical",
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
        lerp: 0.1,
        wheelMultiplier: 1,
        orientation: "vertical",
        smoothWheel: true,
        syncTouch: true,
      };

  return (
    <ReactLenis root options={scrollSettings}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Menu
        hideTrigger={false}
        onMenuStateChange={setMenuState}
        pageRef={pageRef}
        ref={menuRef}
      />
      <ProductDock
        menuAnimating={menuState.isAnimating}
        menuOpen={menuState.isOpen}
        onMenuToggle={() => menuRef.current?.toggleMenu()}
      />

      <div className="page" id="main-content" ref={pageRef} tabIndex={-1}>
        {children}
      </div>
    </ReactLenis>
  );
}

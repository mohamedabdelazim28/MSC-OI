"use client";
import { useTransitionRouter } from "next-view-transitions";
import { playPageWipe } from "@/utils/pageWipe";

const locales = ["en", "ar"];
const defaultLocale = "en";

export const getLocalizedHref = (href) => {
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//")
  ) {
    return href;
  }

  if (!href.startsWith("/")) {
    return href;
  }

  const firstSegment = href.split(/[/?#]/)[1];
  if (locales.includes(firstSegment)) {
    return href;
  }

  const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
  const currentLocale = locales.includes(currentPath.split("/")[1])
    ? currentPath.split("/")[1]
    : defaultLocale;

  return `/${currentLocale}${href === "/" ? "" : href}`;
};

export const useViewTransition = () => {
  const router = useTransitionRouter();

  function slideInOut(href, onRouteChange) {
    playPageWipe({
      hold: 0.75,
      onFilled: () => {
        router.push(href);

        if (onRouteChange) {
          onRouteChange();
        }
      },
    });
  }

  const navigateWithTransition = (href, onRouteChange, options = {}) => {
    const localizedHref = getLocalizedHref(href);
    const currentPath = window.location.pathname;
    if (currentPath === localizedHref) {
      return;
    }

    slideInOut(localizedHref, onRouteChange);
  };

  return { navigateWithTransition, playPageWipe, router };
};
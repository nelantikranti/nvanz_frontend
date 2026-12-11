import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const INDEXABLE_ROUTES = [
  /^\/$/,
  /^\/about-us\/?$/,
  /^\/design-studio\/?$/,
  /^\/commercial-elevator-products\/?$/,
  /^\/products\/?$/,
  /^\/products\/[^/]+\/?$/,
  /^\/home-elevator-products\/?$/,
  /^\/blogs\/?$/,
  /^\/blogs\/technical\/?$/,
  /^\/blogs\/non-technical\/?$/,
  /^\/blog\/[^/]+\/?$/,
  /^\/contact-us\/?$/,
  /^\/privacy-policy\/?$/,
  /^\/terms-and-conditions\/?$/,
];

function CanonicalURL() {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const isIndexable = INDEXABLE_ROUTES.some((route) => route.test(cleanPath));

    if (!isIndexable) {
      canonicalLinks.forEach((link) => link.remove());
      return;
    }

    const canonicalURL = `https://nvanzelevators.com${cleanPath}`;
    let canonicalLink = canonicalLinks[0] || null;

    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }

    canonicalLink.setAttribute("href", canonicalURL);

    canonicalLinks.forEach((link, index) => {
      if (index > 0) link.remove();
    });
  }, [pathname]);

  return null;
}

export default CanonicalURL;

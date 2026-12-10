


import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function CanonicalURL() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Normalize the current path
    const cleanPath =
      pathname === "/"
        ? "/"
        : pathname.replace(/\/+$/, "");

    // Generate canonical URL
    const canonicalURL =
      `https://nvanzelevators.com${cleanPath}`;

    // Find existing canonical tag
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    // Create if it doesn't exist
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    // Update canonical URL
    canonical.setAttribute("href", canonicalURL);

  }, [pathname]);

  return null;
}

export default CanonicalURL;

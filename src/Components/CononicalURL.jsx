
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

function CanonicalURL() {
  const { pathname } = useLocation();

  const cleanPath =
    pathname === "/"
      ? "/"
      : pathname.replace(/\/+$/, "");

  const canonicalURL =
    `https://nvanzelevators.com${cleanPath}`;

  return (
    <Helmet prioritizeSeoTags>
      <link rel="canonical" href={canonicalURL} />
    </Helmet>
  );
}

export default CanonicalURL;

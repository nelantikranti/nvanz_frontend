
import { Helmet } from "react-helmet-async";

const BASE_URL = "https://nvanzelevators.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "NVANZ Elevators",
  url: `${BASE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/NVANZLOGO.png`
  },
  description:
    "NVANZ Elevators provides residential elevator solutions, including hydraulic, traction, MRL and panoramic elevators.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Apeejay Business Center, Raj Bhavan Road",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500082",
    addressCountry: "IN"
  },
  knowsAbout: [
    "Home Elevators",
    "Residential Elevators",
    "Hydraulic Home Elevators",
    "Traction Home Elevators",
    "MRL Home Elevators",
    "Panoramic Home Elevators"
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: `${BASE_URL}/`,
  name: "NVANZ Elevators",
  publisher: {
    "@id": `${BASE_URL}/#organization`
  },
  inLanguage: "en-IN"
};

const safeJsonLd = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

const SEO = ({ product, type = "product" }) => {
  const seo = product?.seo;

  if (!seo) return null;

  const isBlog = type === "blog";

  const pageUrl = seo.canonical;

  const pageImage = isBlog
    ? seo.schema?.image || seo.openGraph?.image
    : seo.openGraph?.image;

  // -----------------------------
  // PRODUCT SCHEMA
  // -----------------------------

  const productSchema = !isBlog
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${pageUrl}#product`,
        name: seo.schema.productName,
        description: seo.schema.description,

        brand: {
          "@type": "Brand",
          name: seo.schema.brand || "NVANZ Elevators"
        },

        manufacturer: {
          "@id": `${BASE_URL}/#organization`
        },

        category: seo.schema.category,
        model: seo.schema.model,
        url: pageUrl,
        image: pageImage ? [pageImage] : []
      }
    : null;

  // -----------------------------
  // BLOG POSTING SCHEMA
  // -----------------------------

  const blogSchema = isBlog
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",

        "@id": `${pageUrl}#blogposting`,

        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl
        },

        headline: seo.schema.headline || seo.title,

        description: seo.schema.description,

        image: pageImage ? [pageImage] : [],

        author: {
          "@type": "Organization",
          name: seo.schema.author || "NVANZ Elevators",
          url: `${BASE_URL}/`
        },

        publisher: {
          "@id": `${BASE_URL}/#organization`
        },

        datePublished: seo.schema.datePublished,

        dateModified:
          seo.schema.dateModified || seo.schema.datePublished,

        inLanguage: seo.schema.inLanguage || "en-IN"
      }
    : null;

  // -----------------------------
  // BREADCRUMB SCHEMA
  // -----------------------------

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BASE_URL}/`
      },

      {
        "@type": "ListItem",
        position: 2,
        name: isBlog ? "Blogs" : "Products",
        item: `${BASE_URL}/${isBlog ? "blogs" : "products"}`
      },

      {
        "@type": "ListItem",
        position: 3,
        name: isBlog
          ? seo.schema.headline || seo.title
          : product.name,
        item: pageUrl
      }
    ]
  };


  // console.log("SEO DATA->", seo?.description);

  return (
    <Helmet>
      {/* BASIC SEO */}

      <html lang="en" />

      <title>{seo.title}</title>

      <meta
        name="description"
        content={seo.description}
      />

      <meta
        name="keywords"
        content={[
          seo.focusKeyword,
          ...(seo.secondaryKeywords || [])
        ]
          .filter(Boolean)
          .join(", ")}
      />

      <link rel="canonical" href={pageUrl} />

      <meta
        name="robots"
        content={seo.robots || "index, follow"}
      />

      {/* OPEN GRAPH */}

      <meta
        property="og:type"
        content={seo.openGraph?.type || (isBlog ? "article" : "product")}
      />

      <meta
        property="og:title"
        content={seo.openGraph?.title || seo.title}
      />

      <meta
        property="og:description"
        content={seo.openGraph?.description || seo.description}
      />

      <meta property="og:url" content={pageUrl} />

      <meta
        property="og:image"
        content={seo.openGraph?.image}
      />

      <meta
        property="og:image:alt"
        content={seo.openGraph?.imageAlt}
      />

      <meta property="og:image:width" content="1200" />

      <meta property="og:image:height" content="630" />

      <meta
        property="og:site_name"
        content="NVANZ Elevators"
      />

      <meta
        property="og:locale"
        content={seo.openGraph?.locale || "en_IN"}
      />

      {/* TWITTER CARDS */}

      <meta
        name="twitter:card"
        content={seo.twitter?.card || "summary_large_image"}
      />

      <meta
        name="twitter:title"
        content={seo.twitter?.title || seo.title}
      />

      <meta
        name="twitter:description"
        content={seo.twitter?.description || seo.description}
      />

      <meta
        name="twitter:image"
        content={seo.twitter?.image || pageImage}
      />

      <meta
        name="twitter:image:alt"
        content={seo.twitter?.imageAlt || seo.openGraph?.imageAlt}
      />

      {/* ORGANIZATION SCHEMA */}

      <script type="application/ld+json">
        {safeJsonLd(organizationSchema)}
      </script>

      {/* WEBSITE SCHEMA */}

      <script type="application/ld+json">
        {safeJsonLd(websiteSchema)}
      </script>

      {/* DYNAMIC PRODUCT / BLOG SCHEMA */}

      {isBlog ? (
        <script type="application/ld+json">
          {safeJsonLd(blogSchema)}
        </script>
      ) : (
        <script type="application/ld+json">
          {safeJsonLd(productSchema)}
        </script>
      )}

      {/* BREADCRUMB SCHEMA */}

      <script type="application/ld+json">
        {safeJsonLd(breadcrumbSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;

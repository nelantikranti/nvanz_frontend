
import { lazy, Suspense, useEffect } from "react";

import { Toaster } from "react-hot-toast";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import NavBar from "./Components/NavBar.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import CanonicalURL from "./Components/CononicalURL.jsx";

// Lazy-loaded components
const Home = lazy(() => import("./Pages/Home.jsx"));
const ElevatorIntro = lazy(() => import("./Components/ElevatorIntro.jsx"));
const AboutPage = lazy(() => import("./Pages/AboutPage.jsx"));
const DigitalStudioPage = lazy(() => import("./Pages/DigitalStudioPage.jsx"));

const CommercialPage = lazy(() => import("./Pages/ProductsPages/CommercialPage.jsx"));
const HomeElevator = lazy(() => import("./Pages/ProductsPages/HomeElevator.jsx"));
const ProductsDetails = lazy(() => import("./Pages/ProductsPages/ProductsDetails.jsx"));
const ProductPage = lazy(() => import("./Pages/ProductsPages/ProductPage.jsx"));

const Blogs = lazy(() => import("./Pages/BlogPages/Blogs.jsx"));
const TechnicalBlogs = lazy(() => import("./Pages/BlogPages/TechnicalBlogs.jsx"));
const NonTechnicalBlogs = lazy(() => import("./Pages/BlogPages/NonTechnicalBlogs.jsx"));
const BlogDetails = lazy(() => import("./Pages/BlogPages/BlogDetails.jsx"));

const ContactUs = lazy(() => import("./Pages/ContactUs.jsx"));
const PrivacyPolicy = lazy(() => import("./Pages/PrivacyPolicy.jsx"));
const TermsAndConditions = lazy(() => import("./Pages/TermsAndConditions.jsx"));
const ErrorPage = lazy(() => import("./Pages/ErrorPage.jsx"));

// Scroll to top when route changes
function ScrollToLocation() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(
        decodeURIComponent(hash.slice(1))
      );

      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div className="relative min-h-screen">

      <ScrollToLocation />
      <CanonicalURL />
      <NavBar />

      {/* <Suspense
        fallback={
          <main className="flex min-h-[40vh] items-center justify-center bg-[#141210]">
            <span
              className="size-9 animate-spin rounded-full border-2 border-[#E9A60F] border-t-transparent"
              aria-label="Loading page"
            />
          </main>
        }
      > */}
        <Routes>

          <Route
            path="/"
            element={
              <>
                {/* <ElevatorIntro /> */}
                <Home />
              </>
            }
          />

          <Route path="/about-us" element={<AboutPage />} />

          <Route path="/design-studio" element={<DigitalStudioPage />} />

          <Route
            path="/commercial-elevator-products"
            element={<CommercialPage />}
          />

          <Route path="/products" element={<ProductPage />} />

          <Route
            path="/home-elevator-products"
            element={<HomeElevator />}
          />

          <Route
            path="/products/:slug"
            element={<ProductsDetails />}
          />

          <Route path="/blogs" element={<Blogs />} />

          <Route
            path="/blogs/technical"
            element={<TechnicalBlogs />}
          />

          <Route
            path="/blogs/non-technical"
            element={<NonTechnicalBlogs />}
          />

          <Route path="/blog/:slug" element={<BlogDetails />} />

          <Route
            path="/blog-details"
            element={
              <Navigate
                to="/blog/wheelchair-accessible-elevator-buying-guide"
                replace
              />
            }
          />

          <Route path="/contact-us" element={<ContactUs />} />

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />

          <Route path="/404" element={<ErrorPage />} />

          <Route
            path="/error-page"
            element={<Navigate to="/404" replace />}
          />

          <Route path="*" element={<ErrorPage />} />

        </Routes>
      {/* </Suspense> */}

<Toaster
  position="top-right"
  reverseOrder={false}
  toastOptions={{
    duration: 4000,
    style: {
      background: "#141210",
      color: "#FFFFFF",
      border: "1px solid #E9A60F",
      borderRadius: "12px",
      fontFamily: "Inter, sans-serif",
      fontSize: "13px",
      padding: "14px 18px",
    },
    success: {
      iconTheme: {
        primary: "#E9A60F",
        secondary: "#141210",
      },
    },
    error: {
      iconTheme: {
        primary: "#EF4444",
        secondary: "#FFFFFF",
      },
    },
  }}
/>

      <Footer />

    </div>
  );
}

export default App;

import { useEffect, useLayoutEffect } from 'react'
import NavBar from './Components/NavBar.jsx'
import DigitalStudioPage from './Pages/DigitalStudioPage.jsx'
import Home from './Pages/Home.jsx'
import ElevatorIntro from './Components/ElevatorIntro.jsx'
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import AboutPage from './Pages/AboutPage.jsx';
import Footer from './Components/Footer/Footer.jsx';
import CommercialPage from './Pages/ProductsPages/CommercialPage.jsx'
import HomeElevator from './Pages/ProductsPages/HomeElevator.jsx'
import ProductsDetails from './Pages/ProductsPages/ProductsDetails.jsx'
import ProductPage from './Pages/ProductsPages/ProductPage.jsx'
import Blogs from './Pages/BlogPages/Blogs.jsx'
import TechnicalBlogs from './Pages/BlogPages/TechnicalBlogs.jsx'
import NonTechnicalBlogs from './Pages/BlogPages/NonTechnicalBlogs.jsx'
import BlogDetails from './Pages/BlogPages/BlogDetails.jsx'

import ContactUs from './Pages/ContactUs.jsx'

import PrivacyPolicy from './Pages/PrivacyPolicy.jsx'

import TermsAndConditions from './Pages/TermsAndConditions.jsx'
import ErrorPage from './Pages/ErrorPage.jsx'



function ScrollToLocation() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])

  return null
}

function RouteSEO() {
  const { pathname, search, hash } = useLocation()

  useLayoutEffect(() => {
    if (typeof window === "undefined") return

    if (pathname !== "/" && pathname.endsWith("/")) {
      window.history.replaceState(
        {},
        "",
        `${pathname.replace(/\/+$/, "")}${search}${hash}`
      )
      window.dispatchEvent(new Event("nvanz-history-change"))
    }

    if (
      window.location.hostname === "www.nvanzelevators.com" ||
      (
        window.location.hostname === "nvanzelevators.com" &&
        window.location.protocol === "http:"
      )
    ) {
      const canonicalPath =
        pathname === "/" ? "/" : pathname.replace(/\/+$/, "")
      const target = `https://nvanzelevators.com${canonicalPath}${search}${hash}`
      window.location.replace(target)
      return
    }

    const legacyOrUtilityPaths = [
      "/404",
      "/error-page",
      "/blog-details",
    ]
    const isIndexable =
      pathname === "/" ||
      [
        "/about-us",
        "/design-studio",
        "/commercial-elevator-products",
        "/products",
        "/home-elevator-products",
        "/blogs",
        "/blogs/technical",
        "/blogs/non-technical",
        "/contact-us",
        "/privacy-policy",
        "/terms-and-conditions",
      ].includes(pathname) ||
      /^\/products\/[^/]+$/.test(pathname) ||
      /^\/blog\/[^/]+$/.test(pathname)

    const isUtilityPage =
      legacyOrUtilityPaths.includes(pathname) ||
      !isIndexable

    const syncCanonical = () => {
      const currentPath =
        window.location.pathname.replace(/\/+$/, "") || "/"
      const utilityPaths = ["/404", "/error-page", "/blog-details"]
      const indexablePaths = [
        "/",
        "/about-us",
        "/design-studio",
        "/commercial-elevator-products",
        "/products",
        "/home-elevator-products",
        "/blogs",
        "/blogs/technical",
        "/blogs/non-technical",
        "/contact-us",
        "/privacy-policy",
        "/terms-and-conditions",
      ]
      const isCurrentUtility =
        utilityPaths.includes(currentPath) ||
        (
          currentPath !== "/" &&
          !indexablePaths.includes(currentPath) &&
          !/^\/products\/[^/]+$/.test(currentPath) &&
          !/^\/blog\/[^/]+$/.test(currentPath)
        )
      const canonicalUrl = isCurrentUtility
        ? null
        : `https://nvanzelevators.com${currentPath === "/" ? "/" : currentPath}`

      const canonicalElements = Array.from(
        document.querySelectorAll('link[rel="canonical"]')
      )

      if (!canonicalUrl) {
        canonicalElements.forEach((element) => element.remove())
        return
      }

      let canonicalElement =
        document.querySelector('link[rel="canonical"][data-nvanz-canonical="true"]') ??
        canonicalElements[0] ??
        null

      if (!canonicalElement) {
        canonicalElement = document.createElement("link")
        canonicalElement.setAttribute("rel", "canonical")
        canonicalElement.setAttribute("data-nvanz-canonical", "true")
        document.head.appendChild(canonicalElement)
      }

      canonicalElement.setAttribute("href", canonicalUrl)
      canonicalElement.setAttribute("data-nvanz-canonical", "true")
      canonicalElements.forEach((element) => {
        if (element !== canonicalElement) element.remove()
      })
    }

    syncCanonical()

    if (isUtilityPage) {
      let robots = document.querySelector('meta[name="robots"]')
      if (!robots) {
        robots = document.createElement("meta")
        robots.setAttribute("name", "robots")
        document.head.appendChild(robots)
      }
      robots.setAttribute("content", "noindex, nofollow")
    } else {
      let robots = document.querySelector('meta[name="robots"]')
      if (!robots) {
        robots = document.createElement("meta")
        robots.setAttribute("name", "robots")
        document.head.appendChild(robots)
      }
      robots.setAttribute(
        "content",
        "index, follow, max-image-preview:large"
      )
    }

    const observer = new MutationObserver(syncCanonical)
    observer.observe(document.head, {
      childList: true,
      attributes: true,
      attributeFilter: ["href", "rel"],
      subtree: true,
    })

    const handleHistoryChange = () => syncCanonical()
    window.addEventListener("popstate", handleHistoryChange)

    if (!window.history.__nvanzCanonicalPatched) {
      const originalPushState = window.history.pushState
      const originalReplaceState = window.history.replaceState

      window.history.pushState = function pushState(...args) {
        originalPushState.apply(this, args)
        window.dispatchEvent(new Event("nvanz-history-change"))
      }
      window.history.replaceState = function replaceState(...args) {
        originalReplaceState.apply(this, args)
        window.dispatchEvent(new Event("nvanz-history-change"))
      }
      window.history.__nvanzCanonicalPatched = true
    }

    window.addEventListener("nvanz-history-change", handleHistoryChange)

    return () => {
      observer.disconnect()
      window.removeEventListener("popstate", handleHistoryChange)
      window.removeEventListener("nvanz-history-change", handleHistoryChange)
    }
  }, [pathname, search, hash])

  return null
}

function App() {
  return (
    <div className="relative min-h-screen">
      <ScrollToLocation />
      <RouteSEO />
      <NavBar />
      <Routes>
        <Route path='/' element={<><ElevatorIntro /><Home /></>} />
        <Route path='/about-us' element={<AboutPage/>}/>
        <Route path='/design-studio' element={<DigitalStudioPage/>}/>
        <Route path="/commercial-elevator-products" element={<CommercialPage/>}/>
        <Route path='/products' element={<ProductPage/>}/>
 <Route path='/home-elevator-products' element={<HomeElevator/>}/>
 <Route path="/products/:slug" element={<ProductsDetails/>}/>

 <Route path='/blogs' element={<Blogs/>}/>

 <Route path='/blogs/technical' element={<TechnicalBlogs/>}/>

 <Route path='/blogs/non-technical' element={<NonTechnicalBlogs/>} />

 <Route path='/blog/:slug' element={<BlogDetails/>}/>
 <Route path='/blog-details' element={<Navigate to='/blog/wheelchair-accessible-elevator-buying-guide' replace/>}/>

 <Route path='/contact-us' element={<ContactUs/>}/>

 <Route path='/privacy-policy' element={<PrivacyPolicy/>}/>

 <Route path='/terms-and-conditions' element={<TermsAndConditions/>}/>

 <Route path='/404' element={<ErrorPage/>}/>
 <Route path='/error-page' element={<Navigate to='/404' replace/>}/>
 <Route path='*' element={<ErrorPage/>}/>
      </Routes>

      <Footer/>
      
      
    </div>
  )
}

export default App

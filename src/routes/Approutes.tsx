import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Subscriptions from "../pages/subscriptions/Subscriptions";
import Contact from "../pages/contact/Contact";
import Academics from "../pages/academics/Academics";
import Media from "../pages/media/Media";
import Partnerships from "../pages/partnerships/Partnerships";

/* =========================================================
   GLOBAL PAGE AND SECTION SCROLLING
========================================================= */

function ScrollToSection() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const sectionId = decodeURIComponent(hash.substring(1));

    const animationFrame = window.requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        console.warn(
          `Section with ID "${sectionId}" was not found on ${pathname}.`
        );
      }
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
    };
  }, [pathname, hash]);

  return null;
}

/* =========================================================
   APPLICATION ROUTES
========================================================= */

export default function AppRoutes() {
  return (
    <>
      <ScrollToSection />

      <Routes>
        {/* PUBLIC WEBSITE */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/media" element={<Media />} />
        <Route path="/partnerships" element={<Partnerships />} />

        {/* PORTALS DISABLED FOR PUBLIC PRODUCTION */}

        <Route
          path="/student-portal/*"
          element={<Navigate to="/" replace />}
        />

        <Route
          path="/staff-portal/*"
          element={<Navigate to="/" replace />}
        />

        <Route
          path="/ceo-portal/*"
          element={<Navigate to="/" replace />}
        />

        <Route
          path="/ict-portal/*"
          element={<Navigate to="/" replace />}
        />

        <Route
          path="/educator-portal/*"
          element={<Navigate to="/" replace />}
        />

        {/* FALLBACK */}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
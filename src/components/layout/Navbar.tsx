
import { useState } from "react";
import type { MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import graciaLogo from "../../assets/images/gracia.png";
import "./Layout.scss";

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
    dropdown: [
      { label: "Who We Are", href: "/about#overview" },
      { label: "Our Mission", href: "/about#mission" },
      { label: "Our Vision", href: "/about#vision" },
      { label: "Our Core Values", href: "/about#values" },
      { label: "Meet Our Team", href: "/about#team" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    dropdown: [
      { label: "Primary Education", href: "/academics#primary" },
      { label: "Secondary Education", href: "/academics#secondary" },
      { label: "Tertiary Education", href: "/academics#tertiary" },
      { label: "Practical Skills", href: "/academics#skills" },
    ],
  },
  {
    label: "Subscriptions",
    href: "/subscriptions",
    dropdown: [
      {
        label: "Data Analysis Packages",
        href: "/subscriptions#data-analysis",
      },
      {
        label: "Graphic Design Packages",
        href: "/subscriptions#graphic-design",
      },
      {
        label: "Payment Options",
        href: "/subscriptions#payments",
      },
    ],
  },
  {
    label: "Partnerships",
    href: "/partnerships",
    dropdown: [
      {
        label: "Partnership Opportunities",
        href: "/partnerships#opportunities",
      },
      {
        label: "Our Impact",
        href: "/partnerships#impact",
      },
      {
        label: "Make a Donation",
        href: "/partnerships#donations",
      },
      {
        label: "Partnership Enquiry",
        href: "/partnerships#enquiry",
      },
    ],
  },
  {
    label: "Media",
    href: "/media",
    dropdown: [
      { label: "News & Announcements", href: "/media#news" },
      { label: "Photo Gallery", href: "/media#gallery" },
      { label: "Events", href: "/media#events" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    dropdown: [
      { label: "Contact Information", href: "/contact#information" },
      { label: "Send an Enquiry", href: "/contact#enquiry" },
    ],
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (label: string) => {
    setActiveDropdown((previous) =>
      previous === label ? null : label
    );
  };

  const preventPortalNavigation = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
  };

  // Determine which main navigation page is currently selected.
  const isActivePage = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === href ||
      location.pathname.startsWith(`${href}/`)
    );
  };

  return (
    <header className="site-header">
      {/* TOP UTILITY BAR */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="utility-location">
            <MapPin size={13} />
            <span>Education · Training · Development</span>
          </div>

          <div className="utility-portals">
            <a
              href="#"
              className="utility-portal"
              onClick={preventPortalNavigation}
            >
              <GraduationCap size={16} />
              <span>Student Portal</span>
              <ArrowUpRight size={12} />
            </a>

            <span className="utility-divider" />

            <a
              href="#"
              className="utility-portal"
              onClick={preventPortalNavigation}
            >
              <BriefcaseBusiness size={15} />
              <span>Staff Portal</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="main-header">
        <div className="container nav-container">

          {/* BRAND LOGO */}
          <Link
            to="/"
            className="brand navbar-brand"
            onClick={closeMenu}
            aria-label="Gracia Education Hub home"
          >
            <img
              src={graciaLogo}
              alt="Gracia Education Hub"
              className="brand-logo navbar-brand-logo"
            />
          </Link>

          {/* NAVIGATION LINKS */}
          <nav
            className={`main-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => {
              const isOpen = activeDropdown === item.label;
              const isActive = isActivePage(item.href);

              return (
                <div
                  className={`nav-item ${
                    item.dropdown ? "has-dropdown" : ""
                  } ${isOpen ? "dropdown-active" : ""} ${
                    isActive ? "active-page" : ""
                  }`}
                  key={item.label}
                  onMouseEnter={() => {
                    if (window.innerWidth > 800 && item.dropdown) {
                      setActiveDropdown(item.label);
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth > 800) {
                      setActiveDropdown(null);
                    }
                  }}
                >
                  <div className="nav-link-wrapper">
                    <Link
                      to={item.href}
                      className="nav-link"
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>

                    {item.dropdown && (
                      <button
                        type="button"
                        className="nav-dropdown-toggle"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isOpen}
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleDropdown(item.label);
                        }}
                      >
                        <ChevronDown
                          size={15}
                          className={`nav-chevron ${
                            isOpen ? "rotated" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.dropdown && (
                    <div
                      className={`nav-dropdown ${
                        isOpen ? "dropdown-open" : ""
                      }`}
                    >
                      <span className="dropdown-heading">
                        {item.label === "Academics"
                          ? "OUR EDUCATION PATHWAYS"
                          : item.label === "Subscriptions"
                          ? "OUR TRAINING PROGRAMMES"
                          : `EXPLORE ${item.label.toUpperCase()}`}
                      </span>

                      {item.dropdown.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          onClick={closeMenu}
                          className="dropdown-link"
                        >
                          <span>{child.label}</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* MOBILE PORTAL LINKS */}
            <div className="mobile-portal-links">
              <a
                href="#"
                onClick={preventPortalNavigation}
              >
                <GraduationCap size={17} />
                Student Portal
                <ArrowUpRight size={14} />
              </a>

              <a
                href="#"
                onClick={preventPortalNavigation}
              >
                <BriefcaseBusiness size={17} />
                Staff Portal
                <ArrowUpRight size={14} />
              </a>
            </div>
          </nav>

          {/* CONTACT BUTTON */}
          <Link
            to="/contact"
            className={`nav-cta ${
              isActivePage("/contact") ? "active-page" : ""
            }`}
            onClick={closeMenu}
          >
            Contact Us
            <ArrowUpRight size={16} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((previous) => !previous);
              setActiveDropdown(null);
            }}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>
    </header>
  );
}

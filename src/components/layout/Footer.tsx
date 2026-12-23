
import type { MouseEvent } from "react";

import {
  ArrowUpRight,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  Mail,
  Globe,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Link } from "react-router-dom";

import graciaLogo from "../../assets/images/gracia.png";

import "./Layout.scss";

export default function Footer() {
  const preventPortalNavigation = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
  };

  return (
    <footer className="site-footer">
      {/* MAIN FOOTER */}
      <div className="container footer-main">

        {/* BRAND COLUMN */}
        <div className="footer-brand">
          <Link
            to="/"
            className="brand footer-logo"
            aria-label="Gracia Education Hub home"
          >
            <img
              src={graciaLogo}
              alt="Gracia Education Hub - Knowledge with purpose, Impact with action."
              className="brand-logo footer-brand-logo"
            />
          </Link>

          <p className="footer-description">
            Promoting affordable, quality all-rounded education,
            training, practical skills and values for students
            and professionals.
          </p>

          <div className="footer-brand-accent" />
        </div>

        {/* EXPLORE */}
        <div className="footer-links">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About Gracia</Link>
          <Link to="/academics">Academics</Link>
          <Link to="/subscriptions">Subscriptions</Link>
          <Link to="/media">Media</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* EDUCATION */}
        <div className="footer-links">
          <h3>Education</h3>

          <Link to="/academics#primary">Primary Education</Link>
          <Link to="/academics#secondary">Secondary Education</Link>
          <Link to="/academics#tertiary">Tertiary Education</Link>
          <Link to="/academics#skills">Practical Skills</Link>
        </div>

        {/* PORTALS */}
        <div className="footer-links footer-portals">
          <h3>Access Portals</h3>

          <a
            href="#"
            className="footer-portal-link"
            onClick={preventPortalNavigation}
          >
            <GraduationCap size={19} />

            <span>
              Student Portal
              <small>Learning and student services</small>
            </span>

            <ArrowUpRight size={15} />
          </a>

          <a
            href="#"
            className="footer-portal-link"
            onClick={preventPortalNavigation}
          >
            <BriefcaseBusiness size={19} />

            <span>
              Staff Portal
              <small>Staff and educator services</small>
            </span>

            <ArrowUpRight size={15} />
          </a>

          {/* CONTACT DETAILS */}
          <div className="footer-contact-details">
            <div>
              <MapPin size={15} />
              <span>Malawi</span>
            </div>

            <a href="tel:0886288400">
              <Phone size={15} />
              <span>0886 288 400</span>
            </a>

            <a href="tel:0984333089">
              <Phone size={15} />
              <span>0984 333 089</span>
            </a>

            <a href="mailto:graciaadmin01@gmail.com">
              <Mail size={15} />
              <span>graciaadmin01@gmail.com</span>
            </a>
          </div>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="footer-links footer-social">
          <h3>Connect With Us</h3>

          <a
            href="https://www.facebook.com/profile.php?id=61593080117405"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="Visit Gracia Education Hub on Facebook"
          >
            <Globe size={19} />
            <span>Facebook</span>
            <ArrowUpRight size={15} />
          </a>

          <a
            href="https://whatsapp.com/channel/0029VbDKmaw1XquPN5LLyv1p"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="Join Gracia Education Hub WhatsApp Channel"
          >
            <MessageCircle size={19} />
            <span>WhatsApp Channel</span>
            <ArrowUpRight size={15} />
          </a>

          <p className="footer-social-description">
            Follow Gracia Education Hub for educational updates,
            announcements, opportunities and important information.
          </p>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} Gracia Education Hub.
            All rights reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>

            <Link to="/" className="back-to-top">
              Back to top
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

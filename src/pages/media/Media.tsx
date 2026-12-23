
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  Newspaper,
  Images,
  Clock3,
  Megaphone,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import "./Media.scss";

const mediaSections = [
  {
    number: "01",
    title: "News & Announcements",
    description:
      "Stay informed about institutional developments, educational updates, opportunities and important announcements from Gracia Education Hub.",
    icon: Newspaper,
    target: "#news",
  },
  {
    number: "02",
    title: "Photo Gallery",
    description:
      "Explore photographs capturing learning experiences, institutional activities, practical training and memorable moments at Gracia.",
    icon: Camera,
    target: "#gallery",
  },
  {
    number: "03",
    title: "Events",
    description:
      "Discover institutional events, educational activities, training programmes and other important engagements.",
    icon: CalendarDays,
    target: "#events",
  },
];

function Media() {
  return (
    <div className="media-page">
      <Navbar />

      <main>
        {/* PAGE HERO */}
        <section className="media-hero">
          <div className="container media-hero-content">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="media-eyebrow">
                GRACIA EDUCATION HUB · MEDIA CENTRE
              </span>

              <h1>
                Stories, moments
                <span> and opportunities.</span>
              </h1>

              <p>
                Explore the latest updates, institutional activities,
                photographs and events from Gracia Education Hub.
                Stay connected with our educational journey.
              </p>

              <div className="media-hero-actions">
                <a href="#news" className="media-primary-button">
                  Explore Updates
                  <ArrowRight size={17} />
                </a>

                <a href="#gallery" className="media-secondary-button">
                  View Gallery
                </a>
              </div>

              <div className="media-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>Media</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MEDIA OVERVIEW */}
        <section className="media-overview section">
          <div className="container">
            <div className="media-section-heading">
              <span className="media-label">
                EXPLORE OUR MEDIA CENTRE
              </span>

              <h2>Stay connected with Gracia.</h2>

              <p>
                Follow our activities and keep up with the developments
                taking place across Gracia Education Hub.
              </p>
            </div>

            <div className="media-overview-grid">
              {mediaSections.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    href={item.target}
                    className="media-overview-card"
                    key={item.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                  >
                    <div className="media-overview-top">
                      <span>{item.number}</span>

                      <div className="media-overview-icon">
                        <Icon size={24} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <span className="media-overview-link">
                      Explore section
                      <ArrowUpRight size={17} />
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        {/* NEWS AND ANNOUNCEMENTS */}
        <section id="news" className="media-content-section media-news section">
          <div className="container">
            <div className="media-content-heading">
              <div>
                <span className="media-label">
                  LATEST INFORMATION
                </span>

                <h2>News & Announcements</h2>

                <p>
                  Important updates, institutional news and announcements
                  from Gracia Education Hub.
                </p>
              </div>

              <div className="media-heading-icon">
                <Megaphone size={30} />
              </div>
            </div>

            <div className="media-empty-state">
              <div className="media-empty-icon">
                <Newspaper size={34} strokeWidth={1.5} />
              </div>

              <span className="media-empty-label">
                NEWSROOM
              </span>

              <h3>News and updates will appear here.</h3>

              <p>
                This section will feature official Gracia announcements,
                educational updates, institutional developments and
                important opportunities.
              </p>

              <Link to="/contact" className="media-text-link">
                Contact Gracia Education Hub
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* PHOTO GALLERY */}
        <section id="gallery" className="media-content-section media-gallery section">
          <div className="container">
            <div className="media-content-heading">
              <div>
                <span className="media-label">
                  MOMENTS AT GRACIA
                </span>

                <h2>Photo Gallery</h2>

                <p>
                  A visual collection of learning experiences,
                  institutional activities and practical skills development.
                </p>
              </div>

              <div className="media-heading-icon">
                <Images size={30} />
              </div>
            </div>

            <div className="media-gallery-placeholder">
              <div className="media-gallery-placeholder-icon">
                <Camera size={38} strokeWidth={1.5} />
              </div>

              <span className="media-empty-label">
                GRACIA PHOTO COLLECTION
              </span>

              <h3>Our moments, captured.</h3>

              <p>
                Photographs of Gracia students, educators, practical
                training, institutional activities and events will
                be showcased here.
              </p>

              <Link to="/contact" className="media-text-link">
                Get in touch
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* EVENTS */}
        <section id="events" className="media-content-section media-events section">
          <div className="container">
            <div className="media-content-heading">
              <div>
                <span className="media-label">
                  WHAT'S HAPPENING
                </span>

                <h2>Events & Activities</h2>

                <p>
                  Keep up with educational activities, institutional
                  engagements and upcoming events.
                </p>
              </div>

              <div className="media-heading-icon">
                <CalendarDays size={30} />
              </div>
            </div>

            <div className="media-empty-state">
              <div className="media-empty-icon">
                <Clock3 size={34} strokeWidth={1.5} />
              </div>

              <span className="media-empty-label">
                EVENTS CALENDAR
              </span>

              <h3>Upcoming events will be published here.</h3>

              <p>
                Visit this section for confirmed event announcements,
                programme information, schedules and other institutional
                activities.
              </p>

              <Link to="/contact" className="media-text-link">
                Make an enquiry
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* CLOSING SECTION */}
        <section className="media-closing">
          <div className="container media-closing-content">
            <span className="media-label">
              CONNECT WITH GRACIA
            </span>

            <h2>
              Be part of
              <span> our journey.</span>
            </h2>

            <p>
              Connect with Gracia Education Hub and stay informed
              about our educational programmes, activities and opportunities.
            </p>

            <Link to="/contact" className="media-closing-button">
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Media;

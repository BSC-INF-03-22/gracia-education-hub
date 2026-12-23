
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Eye,
  ShieldCheck,
  UsersRound,
  Hammer,
  Award,
  Lightbulb,
  BookOpen,
  ChartNoAxesCombined,
  Monitor,
  AppWindow,
  BriefcaseBusiness,
  Sprout,
  Factory,
  Palette,
  TrendingUp,
  ClipboardCheck,
  Apple,
  GraduationCap,
  Phone,
  Mail,
} from "lucide-react";

import type { ElementType } from "react";
import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { siteContent } from "../../data/siteContent";

import institutionImage from "../../assets/images/optimized/Gracia Education Hub Students.webp";

import "./About.scss";

const teamPhotoFiles = import.meta.glob(
  "../../assets/images/optimized/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
) as Record<string, string>;

const getTeamPhoto = (fileName: string): string | undefined => {
  const matchingEntry = Object.entries(teamPhotoFiles).find(
    ([path]) => path.endsWith(`/${fileName}`)
  );

  return matchingEntry?.[1];
};

const valueIcons: Record<string, ElementType> = {
  integrity: ShieldCheck,
  inclusion: UsersRound,
  "hard work": Hammer,
  excellence: Award,
  innovation: Lightbulb,
};

const focusIcons: Record<string, ElementType> = {
  "data analysis": ChartNoAxesCombined,
  "computer basics": Monitor,
  "learning software packages": AppWindow,
  "job application assistance": BriefcaseBusiness,
  "crop growing and animal rearing": Sprout,
  manufacturing: Factory,
  "photoshop designing": Palette,
  "entrepreneurship, investment and business management": TrendingUp,
  "monitoring and evaluation": ClipboardCheck,
  nutrition: Apple,
  "courses and training": GraduationCap,
};

const teamMembers = [
  {
    number: "01",
    name: "Hastings Bwanali Taombe",
    position: "Chief Executive Officer",
    photo: "2.webp",
    confirmed: true,
  },
  {
    number: "02",
    name: "Bright Chifwenthe",
    position: "Chief Executive Officer",
    photo: "3.webp",
    confirmed: true,
  },
  {
    number: "03",
    name: "Emily Manase",
    position: "Marketing and Communication Officer",
    photo: "4.webp",
    confirmed: false,
  },
  {
    number: "04",
    name: "Profile to be updated",
    position: "Programme / Operations Manager",
    photo: "5.webp",
    confirmed: false,
  },
  {
    number: "05",
    name: "Cosmas Davison Simenti",
    position: "Designer lead",
    photo: "6.webp",
    confirmed: false,
  },
  {
    number: "06",
    name: "Paul Matewere",
    position: "ICT and Digital Skills",
    photo: "8.webp",
    confirmed: false,
  },
  {
    number: "07",
    name: "Oscar Taombe",
    position: "Social Media and Digital Marketing",
    photo: "1.webp",
    confirmed: false,
  },
];

function About() {
  return (
    <div className="about-page">
      <Navbar />

      <main>
        {/* PAGE HERO */}
        <section className="about-hero">
          <div className="about-hero-image">
            <img
              src={institutionImage}
              alt="Gracia Education Hub learners"
            />
          </div>

          <div className="about-hero-overlay" />

          <div className="container about-hero-content">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="about-eyebrow">
                EDUCATION · TRAINING · DEVELOPMENT
              </span>

              <h1>About Gracia Education Hub</h1>

              <p>
                Creating opportunities through affordable, quality
                education, professional development and practical skills.
              </p>

              <div className="about-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>About Gracia</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section
          className="about-introduction section"
          id="overview"
        >
          <div className="container about-intro-grid">
            <motion.div
              className="about-intro-heading"
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="about-section-label">
                WHO WE ARE
              </span>

              <h2>
                Education that creates
                <span> opportunities.</span>
              </h2>

              <div className="about-heading-line" />
            </motion.div>

            <motion.div
              className="about-intro-copy"
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p>
                Gracia Education Hub is committed to making quality
                education and practical training accessible to students
                and professionals.
              </p>

              <p>
                We support academic development, personal growth and
                the acquisition of relevant skills. Through different
                education pathways and areas of practical learning,
                we aim to help individuals develop the knowledge,
                abilities and values needed to contribute meaningfully
                to society.
              </p>

              <Link to="/academics" className="about-text-link">
                Explore our education pathways
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section className="about-purpose section">
          <div className="container">
            <div className="about-section-heading">
              <span className="about-section-label">
                OUR DIRECTION
              </span>

              <h2>Our purpose and aspirations.</h2>

              <p>
                Our mission and vision guide our commitment to education,
                development and meaningful impact.
              </p>
            </div>

            <div className="about-purpose-grid">
              <motion.article
                id="mission"
                className="about-purpose-card mission"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <div className="about-purpose-icon">
                  <Target size={28} />
                </div>

                <span>OUR MISSION</span>

                <h3>What we are here to do</h3>

                <p>{siteContent.mission.description}</p>
              </motion.article>

              <motion.article
                id="vision"
                className="about-purpose-card vision"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <div className="about-purpose-icon">
                  <Eye size={28} />
                </div>

                <span>OUR VISION</span>

                <h3>What we aspire to become</h3>

                <p>{siteContent.vision.description}</p>
              </motion.article>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section
          className="about-values section"
          id="values"
        >
          <div className="container">
            <div className="about-section-heading">
              <span className="about-section-label">
                WHAT WE STAND FOR
              </span>

              <h2>Values that shape our approach.</h2>

              <p>
                We believe education should develop knowledge, character,
                responsibility and the confidence to make a difference.
              </p>
            </div>

            <div className="about-values-grid">
              {siteContent.values.map((value, index) => {
                const Icon =
                  valueIcons[value.toLowerCase()] || Lightbulb;

                return (
                  <motion.article
                    className="about-value-card"
                    key={value}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                    }}
                  >
                    <span className="about-value-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="about-value-icon">
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <h3>{value}</h3>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* FOCUS AREAS */}
        <section className="about-focus section">
          <div className="container">
            <div className="about-focus-heading">
              <div>
                <span className="about-section-label">
                  OUR AREAS OF FOCUS
                </span>

                <h2>Learning beyond the classroom.</h2>
              </div>

              <p>
                We recognise the importance of academic knowledge,
                professional capabilities and practical skills in
                everyday life and the world of work.
              </p>
            </div>

            <div className="about-focus-grid">
              {siteContent.focusAreas.map((area, index) => {
                const Icon =
                  focusIcons[area.toLowerCase()] || BookOpen;

                return (
                  <motion.article
                    className="about-focus-card"
                    key={area}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.04,
                    }}
                  >
                    <span className="about-focus-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="about-focus-icon">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <h3>{area}</h3>

                    <ArrowUpRight
                      size={18}
                      className="about-focus-arrow"
                    />
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* LEADERSHIP AND TEAM */}
        <section
          className="about-team section"
          id="team"
        >
          <div className="container">
            <div className="about-team-heading">
              <div>
                <span className="about-section-label">
                  THE PEOPLE BEHIND GRACIA
                </span>

                <h2>Meet Our Team.</h2>
              </div>

              <p>
                Meet the leadership and professional roles identified
                within Gracia Education Hub. Team profiles will be
                updated as additional information and photographs
                become available.
              </p>
            </div>

            <div className="about-team-grid">
              {teamMembers.map((member, index) => {
                const photo = getTeamPhoto(member.photo);

                return (
                  <motion.article
                    className="about-team-card"
                    key={member.number}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.07,
                    }}
                  >
                    <div className="about-team-photo-placeholder">
                      {photo ? (
                        <img
                          src={photo}
                          alt={`${member.name} - Gracia Education Hub`}
                          className="about-team-photo"
                          loading="lazy"
                        />
                      ) : (
                        <>
                          <UsersRound
                            size={42}
                            strokeWidth={1.2}
                          />

                          <span>PHOTO</span>
                        </>
                      )}
                    </div>

                    <div className="about-team-details">
                      <span className="about-team-number">
                        {member.number}
                      </span>

                      <span className="about-team-position">
                        {member.position}
                      </span>

                      <h3>{member.name}</h3>

                      {!member.confirmed && (
                        <span className="about-team-status">
                          Name and profile pending
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* GENERAL ENQUIRIES */}
        <section className="about-contact section">
          <div className="container">
            <div className="about-contact-grid">
              <motion.div
                className="about-contact-intro"
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="about-section-label">
                  GET IN TOUCH
                </span>

                <h2>General enquiries.</h2>

                <p>
                  Have a question about Gracia Education Hub,
                  our education pathways, training opportunities
                  or services? Contact our team using the details below.
                </p>

                <Link
                  to="/contact"
                  className="about-text-link"
                >
                  Visit our contact page
                  <ArrowRight size={18} />
                </Link>
              </motion.div>

              <motion.div
                className="about-contact-details"
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <a
                  href="tel:0886288400"
                  className="about-contact-item"
                >
                  <span className="about-contact-icon">
                    <Phone size={21} />
                  </span>

                  <span className="about-contact-text">
                    <small>GENERAL ENQUIRIES</small>
                    <strong>0886 288 400</strong>
                  </span>

                  <ArrowUpRight size={18} />
                </a>

                <a
                  href="tel:0984333089"
                  className="about-contact-item"
                >
                  <span className="about-contact-icon">
                    <Phone size={21} />
                  </span>

                  <span className="about-contact-text">
                    <small>GENERAL ENQUIRIES</small>
                    <strong>0984 333 089</strong>
                  </span>

                  <ArrowUpRight size={18} />
                </a>

                <a
                  href="mailto:graciaadmin01@gmail.com"
                  className="about-contact-item"
                >
                  <span className="about-contact-icon">
                    <Mail size={21} />
                  </span>

                  <span className="about-contact-text">
                    <small>EMAIL ADDRESS</small>
                    <strong>graciaadmin01@gmail.com</strong>
                  </span>

                  <ArrowUpRight size={18} />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CLOSING SECTION */}
        <section className="about-closing">
          <div className="container about-closing-content">
            <span className="about-section-label">
              DISCOVER WHAT IS POSSIBLE
            </span>

            <h2>
              Your next opportunity
              <span> begins with learning.</span>
            </h2>

            <p>
              Discover the education pathways and practical learning
              opportunities available through Gracia Education Hub.
            </p>

            <Link
              to="/academics"
              className="about-closing-button"
            >
              Explore Academics
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default About;

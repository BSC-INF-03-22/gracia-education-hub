
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  UsersRound,
  Megaphone,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Monitor,
  GraduationCap,
  Building2,
  Phone,
  Mail,
  UserRound,
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import institutionImage from "../../assets/images/optimized/Gracia Education Hub Students.webp";

import "./Contact.scss";

/*
=========================================================
LEADERSHIP PHOTOGRAPHS

2.png = Hastings Bwanali Taombe
3.png = Bright Chifwenthe

Additional numbered PNG files can be added later.
=========================================================
*/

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

/*
=========================================================
ORGANISATIONAL DEPARTMENTS
=========================================================
*/

const departments = [
  {
    number: "01",
    name: "Marketing and Communication",
    description:
      "Responsible for organisational communication, public relations, marketing activities, brand visibility and engagement with the wider community.",
    icon: Megaphone,
    responsibilities: [
      "Marketing and brand communication",
      "Public relations and media",
      "Community engagement",
      "Promotional activities",
    ],
    officer: "To be confirmed",
    phone: "To be provided",
    email: "To be provided",
  },
  {
    number: "02",
    name: "Programme and Operations",
    description:
      "Coordinates educational programmes, training activities and operational processes to support the delivery of Gracia's services.",
    icon: BriefcaseBusiness,
    responsibilities: [
      "Programme coordination",
      "Educational activities",
      "Training operations",
      "Service delivery",
    ],
    officer: "To be confirmed",
    phone: "To be provided",
    email: "To be provided",
  },
  {
    number: "03",
    name: "Finance and Investments",
    description:
      "Supports financial administration, investment-related activities, financial planning and responsible management of organisational resources.",
    icon: ChartNoAxesCombined,
    responsibilities: [
      "Financial administration",
      "Investment activities",
      "Financial planning",
      "Resource management",
    ],
    officer: "To be confirmed",
    phone: "To be provided",
    email: "To be provided",
  },
  {
    number: "04",
    name: "ICT and Digital Skills",
    description:
      "Supports information technology, digital learning, technical services and the development of practical digital skills.",
    icon: Monitor,
    responsibilities: [
      "ICT support and services",
      "Digital skills development",
      "Technology-related training",
      "Digital learning support",
    ],
    officer: "To be confirmed",
    phone: "To be provided",
    email: "To be provided",
  },
];

/*
=========================================================
LEADERSHIP
=========================================================
*/

const leadership = [
  {
    number: "01",
    name: "Hastings Bwanali Taombe",
    position: "Chief Executive Officer",
    photo: "2.webp",
    description:
      "Provides executive leadership and strategic direction for Gracia Education Hub.",
  },
  {
    number: "02",
    name: "Bright Chifwenthe",
    position: "Chief Executive Officer",
    photo: "3.webp",
    description:
      "Provides executive leadership and contributes to the strategic direction and development of Gracia Education Hub.",
  },
];

const Contact = () => {
  return (
    <>
      <Navbar />

      <main className="contact-page">

        {/* PAGE BANNER */}
        <section
          className="contact-hero"
          style={{
            backgroundImage: `url("${institutionImage}")`,
          }}
        >
          <div className="contact-hero-overlay">
            <div className="contact-container contact-hero-content">

              <div className="contact-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>Contact</span>
              </div>

              <motion.div
                className="contact-hero-heading"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <span className="contact-hero-accent">
                  EDUCATION · TRAINING · DEVELOPMENT
                </span>

                <h1>Contact Us</h1>

                <p>
                  Connect with Gracia Education Hub.
                </p>
              </motion.div>

            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="contact-introduction">
          <div className="contact-container contact-introduction-inner">

            <div>
              <span className="section-eyebrow">
                GET IN TOUCH
              </span>

              <h2>We are here to assist.</h2>
            </div>

            <p>
              Gracia Education Hub has different departments that support
              various organisational roles and areas of responsibility.
              Explore the areas relevant to your enquiry.
            </p>

          </div>
        </section>

        {/* ORGANISATIONAL DEPARTMENTS / ENQUIRIES */}
        <section
          className="departments-section"
          id="enquiry"
        >
          <div className="contact-container">

            <div className="section-heading">

              <div>
                <span className="section-eyebrow">
                  ORGANISATIONAL STRUCTURE
                </span>

                <h2>Organisational Departments</h2>
              </div>

              <p>
                Find the department that best matches your enquiry. Each
                department supports a different area of our organisation.
              </p>

            </div>

            <div className="departments-grid">

              {departments.map((department, index) => {
                const Icon = department.icon;

                return (
                  <motion.article
                    className="department-card"
                    key={department.number}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                  >

                    <div className="department-card-top">

                      <span className="department-number">
                        {department.number}
                      </span>

                      <div className="department-icon">
                        <Icon size={27} strokeWidth={1.6} />
                      </div>

                    </div>

                    <h3>{department.name}</h3>

                    <p className="department-description">
                      {department.description}
                    </p>

                    <div className="department-responsibilities">

                      <h4>AREAS OF RESPONSIBILITY</h4>

                      <ul>
                        {department.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                    </div>

                    <div className="department-contact-details">

                      <h4>DEPARTMENT CONTACT</h4>

                      <div className="department-detail">
                        <UserRound size={16} />
                        <span>{department.officer}</span>
                      </div>

                      <div className="department-detail">
                        <Phone size={16} />
                        <span>{department.phone}</span>
                      </div>

                      <div className="department-detail">
                        <Mail size={16} />
                        <span>{department.email}</span>
                      </div>

                    </div>

                  </motion.article>
                );
              })}

            </div>

            <p className="department-note">
              Department officers and direct contact details will be published
              once officially confirmed.
            </p>

          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="leadership-section">
          <div className="contact-container">

            <div className="leadership-heading">

              <span className="section-eyebrow">
                OUR LEADERSHIP
              </span>

              <h2>Leadership at Gracia.</h2>

              <p>
                The leadership team at Gracia Education Hub appointed the
                following individuals as Chief Executive Officers of Gracia
                Education Hub.
              </p>

            </div>

            <div className="leadership-grid">

              {leadership.map((person, index) => {
                const photo = getTeamPhoto(person.photo);

                return (
                  <motion.article
                    className="leadership-card"
                    key={person.number}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                  >

                    <div className="leadership-card-top">

                      <span>{person.number}</span>

                      <UsersRound
                        size={25}
                        strokeWidth={1.5}
                      />

                    </div>

                    <div className="leadership-avatar">

                      {photo ? (
                        <img
                          src={photo}
                          alt={`${person.name} - Chief Executive Officer, Gracia Education Hub`}
                          className="leadership-photo"
                          loading="lazy"
                        />
                      ) : (
                        <UserRound
                          size={44}
                          strokeWidth={1.2}
                        />
                      )}

                    </div>

                    <span className="leadership-position">
                      {person.position}
                    </span>

                    <h3>{person.name}</h3>

                    <p>{person.description}</p>

                  </motion.article>
                );
              })}

            </div>

          </div>
        </section>

        {/* LEARNING AND DEVELOPMENT */}
        <section className="contact-learning-section">
          <div className="contact-container">

            <div className="contact-learning-heading">

              <span className="section-eyebrow">
                EXPLORE GRACIA
              </span>

              <h2>Discover opportunities to grow.</h2>

              <p>
                Explore our educational programmes and subscription options
                to find opportunities that match your learning and development
                goals.
              </p>

            </div>

            <div className="contact-learning-grid">

              <Link
                to="/academics"
                className="contact-learning-card"
              >

                <div className="learning-card-icon">
                  <GraduationCap size={30} />
                </div>

                <div>
                  <span>01 / ACADEMICS</span>

                  <h3>Explore our programmes</h3>

                  <p>
                    Discover educational pathways, courses and practical
                    learning opportunities.
                  </p>
                </div>

                <ArrowUpRight size={22} />

              </Link>

              <Link
                to="/subscriptions"
                className="contact-learning-card"
              >

                <div className="learning-card-icon">
                  <Building2 size={30} />
                </div>

                <div>
                  <span>02 / SUBSCRIPTIONS</span>

                  <h3>Explore subscriptions</h3>

                  <p>
                    Learn about available subscription options and payment
                    arrangements.
                  </p>
                </div>

                <ArrowUpRight size={22} />

              </Link>

            </div>
          </div>
        </section>

        {/* GENERAL CONTACT INFORMATION */}
        <section
          className="general-contact-section"
          id="information"
        >
          <div className="contact-container general-contact-inner">

            <div className="general-contact-copy">

              <span className="section-eyebrow">
                GENERAL ENQUIRIES
              </span>

              <h2>Need further assistance?</h2>

              <p>
                For general enquiries about Gracia Education Hub,
                our educational programmes and services, contact us
                through the official communication channels below.
              </p>

            </div>

            <div className="general-contact-details">

              <a
                href="tel:0886288400"
                className="general-contact-item"
              >
                <Phone size={21} />

                <div>
                  <span>TELEPHONE</span>
                  <p>0886 288 400</p>
                </div>
              </a>

              <a
                href="tel:0984333089"
                className="general-contact-item"
              >
                <Phone size={21} />

                <div>
                  <span>TELEPHONE</span>
                  <p>0984 333 089</p>
                </div>
              </a>

              <a
                href="mailto:graciaadmin01@gmail.com"
                className="general-contact-item"
              >
                <Mail size={21} />

                <div>
                  <span>EMAIL</span>
                  <p>graciaadmin01@gmail.com</p>
                </div>
              </a>

            </div>

          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="contact-closing">
          <div className="contact-container contact-closing-inner">

            <div>
              <span>YOUR NEXT STEP STARTS HERE</span>

              <h2>
                Learning opens doors.
                <br />
                Let's move forward together.
              </h2>
            </div>

            <Link
              to="/academics"
              className="contact-closing-button"
            >
              Explore learning
              <ArrowRight size={19} />
            </Link>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
};

export default Contact;

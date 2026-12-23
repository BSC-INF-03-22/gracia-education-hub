import { useEffect, useState, type ElementType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Target,
  Eye,
  Heart,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Sparkles,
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
  ShieldCheck,
  UsersRound,
  Hammer,
  Award,
  CalendarDays,
  Bell,
  Laptop,
  Users,
  FileText,
  Video,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { siteContent } from "../../data/siteContent";

import institutionImage from "../../assets/images/optimized/Gracia Education Hub Students.webp";
import primaryImage from "../../assets/images/optimized/primary.webp";
import secondaryImage from "../../assets/images/secondary.jfif";
import tertiaryImage from "../../assets/images/tertiary.jfif";
import practicalSkillsImage from "../../assets/images/optimized/practical-skills.webp";
import ceoImage from "../../assets/images/optimized/2.webp";

import "./Home.scss";

/* =========================================================
   HERO SLIDES — FIVE TRANSITIONS
========================================================= */

const heroSlides = [
  {
    eyebrow: "EDUCATION · TRAINING · DEVELOPMENT",
    title: "Education that inspires purpose.",
    description:
      "Empowering learners and professionals through affordable, quality education and practical skills.",
    image: institutionImage,
    primaryAction: "Explore Academics",
    primaryLink: "/academics",
    secondaryAction: "Discover Gracia",
    secondaryLink: "/about",
  },
  {
    eyebrow: "BUILDING STRONG FOUNDATIONS",
    title: "Every learner deserves an opportunity.",
    description:
      "Supporting young learners with educational opportunities that build confidence, knowledge and a strong foundation for the future.",
    image: primaryImage,
    primaryAction: "Primary Education",
    primaryLink: "/academics#primary",
    secondaryAction: "Discover Gracia",
    secondaryLink: "/about",
  },
  {
    eyebrow: "KNOWLEDGE · GROWTH · OPPORTUNITY",
    title: "Learning opens doors to a brighter future.",
    description:
      "Encouraging academic development and helping learners build the knowledge and confidence to progress.",
    image: secondaryImage,
    primaryAction: "Secondary Education",
    primaryLink: "/academics#secondary",
    secondaryAction: "Explore Academics",
    secondaryLink: "/academics",
  },
  {
    eyebrow: "ADVANCED LEARNING · CAREER DEVELOPMENT",
    title: "Advance your knowledge and professional growth.",
    description:
      "Supporting further learning through specialised knowledge, data analysis, digital productivity and professional development.",
    image: tertiaryImage,
    primaryAction: "Tertiary Education",
    primaryLink: "/academics#tertiary",
    secondaryAction: "Explore Academics",
    secondaryLink: "/academics",
  },
  {
    eyebrow: "PRACTICAL SKILLS · INNOVATION · ENTERPRISE",
    title: "Transform knowledge into practical ability.",
    description:
      "Develop useful skills in computer basics, agriculture, manufacturing, creative design and entrepreneurship.",
    image: practicalSkillsImage,
    primaryAction: "Practical Skills",
    primaryLink: "/academics#skills",
    secondaryAction: "Discover Gracia",
    secondaryLink: "/about",
  },
];

/* =========================================================
   EDUCATION PATHWAY ICONS AND IMAGES
========================================================= */

const pathwayIcons = [
  BookOpen,
  GraduationCap,
  Lightbulb,
  Sparkles,
];

const pathwayImages = [
  primaryImage,
  secondaryImage,
  tertiaryImage,
  practicalSkillsImage,
];

/* =========================================================
   FOCUS AREA ICONS
========================================================= */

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

/* =========================================================
   CORE VALUE ICONS
========================================================= */

const valueIcons: Record<string, ElementType> = {
  integrity: ShieldCheck,
  inclusion: UsersRound,
  "hard work": Hammer,
  excellence: Award,
  innovation: Lightbulb,
};

/* =========================================================
   HOMEPAGE ANNOUNCEMENTS
========================================================= */

const homepageAnnouncements = [
  {
    category: "ADMISSIONS",
    title: "Explore admission and enrolment opportunities",
    description:
      "Prospective learners can explore the available education pathways and review the relevant programme information before applying.",
    icon: GraduationCap,
    link: "/academics",
    action: "Explore academics",
    priority: "Important information",
  },
  {
    category: "ACADEMIC INFORMATION",
    title: "Stay informed about academic activities",
    description:
      "Learners should use official Gracia communication channels for confirmed information about learning activities, assessments and academic schedules.",
    icon: CalendarDays,
    link: "/contact",
    action: "Contact the institution",
    priority: "Learner notice",
  },
  {
    category: "DIGITAL LEARNING",
    title: "Make use of digital learning opportunities",
    description:
      "Digital learning services can support access to learning materials, course activities and virtual learning experiences.",
    icon: Laptop,
    link: "/academics",
    action: "View learning pathways",
    priority: "Learning support",
  },
  {
    category: "PRACTICAL SKILLS",
    title: "Develop skills for work and everyday life",
    description:
      "Explore practical skills and training areas that encourage creativity, problem-solving and personal development.",
    icon: Lightbulb,
    link: "/academics",
    action: "Explore programmes",
    priority: "Skills development",
  },
  {
    category: "STUDENT SERVICES",
    title: "Use the official student support channels",
    description:
      "For enquiries about learning, registration or student services, contact Gracia through its official communication channels.",
    icon: Users,
    link: "/contact",
    action: "Get in touch",
    priority: "Student information",
  },
];

/* =========================================================
   LEARNING EXPERIENCE
========================================================= */

const learningFeatures = [
  {
    number: "01",
    title: "Learning resources",
    description:
      "Access structured learning materials and supporting resources that help learners engage with their studies.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Digital learning",
    description:
      "Use digital learning environments to support flexible access to educational content and learning activities.",
    icon: Laptop,
  },
  {
    number: "03",
    title: "Virtual classrooms",
    description:
      "Virtual learning tools can support live teaching, discussion and interaction beyond the traditional classroom.",
    icon: Video,
  },
  {
    number: "04",
    title: "Learner support",
    description:
      "Clear communication and guidance help learners navigate their educational journey and access relevant services.",
    icon: Users,
  },
];

/* =========================================================
   INSTITUTIONAL COMMITMENTS
========================================================= */

const institutionalCommitments = [
  {
    title: "Accessible learning",
    description:
      "Encouraging educational opportunities for learners at different stages and with different goals.",
  },
  {
    title: "Practical development",
    description:
      "Connecting knowledge with practical capabilities that can be applied in everyday and professional settings.",
  },
  {
    title: "Responsible innovation",
    description:
      "Promoting thoughtful use of technology, creativity and continuous learning.",
  },
];

/* =========================================================
   HOME PAGE
========================================================= */

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const educationLevels = siteContent.educationLevels;
  const currentSlide = heroSlides[activeSlide];

  /* HERO SLIDER CONTROLS */

  const showPreviousSlide = () => {
    setActiveSlide(
      (previous) =>
        (previous - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const showNextSlide = () => {
    setActiveSlide(
      (previous) => (previous + 1) % heroSlides.length
    );
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      setActiveSlide(
        (previous) => (previous + 1) % heroSlides.length
      );
    }, 6500);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="home-page">
      <Navbar />

      <main>
        {/* MAIN HERO SLIDER */}

        <section className="hero-section">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              className="hero-slide"
              style={{
                backgroundImage: `url("${currentSlide.image}")`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="hero-overlay" />

              <div className="container hero-container">
                <motion.div
                  className="hero-content"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <div className="hero-accent-line" />

                  <span className="hero-eyebrow">
                    {currentSlide.eyebrow}
                  </span>

                  <h1>{currentSlide.title}</h1>

                  <p className="hero-description">
                    {currentSlide.description}
                  </p>

                  <div className="hero-actions">
                    <Link
                      to={currentSlide.primaryLink}
                      className="primary-button"
                    >
                      {currentSlide.primaryAction}
                      <ArrowRight size={18} />
                    </Link>

                    <Link
                      to={currentSlide.secondaryLink}
                      className="secondary-button"
                    >
                      {currentSlide.secondaryAction}
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            className="hero-control hero-prev"
            onClick={showPreviousSlide}
            aria-label="Previous slide"
          >
            <ChevronLeft size={19} />
            <span>PREV</span>
          </button>

          <button
            type="button"
            className="hero-control hero-next"
            onClick={showNextSlide}
            aria-label="Next slide"
          >
            <span>NEXT</span>
            <ChevronRight size={19} />
          </button>

          <div className="hero-bottom-controls">
            <div className="hero-pagination">
              <span className="slide-count">
                {String(activeSlide + 1).padStart(2, "0")}
                {" / "}
                {String(heroSlides.length).padStart(2, "0")}
              </span>

              <div className="slide-indicators">
                {heroSlides.map((slide, index) => (
                  <button
                    type="button"
                    key={slide.eyebrow}
                    className={`slide-indicator ${
                      activeSlide === index ? "active" : ""
                    }`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-pressed={activeSlide === index}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="hero-pause-button"
              onClick={() =>
                setIsPaused((previous) => !previous)
              }
              aria-label={
                isPaused ? "Play slideshow" : "Pause slideshow"
              }
            >
              {isPaused ? (
                <Play size={15} />
              ) : (
                <Pause size={15} />
              )}
            </button>
          </div>
        </section>

        {/* EDUCATION PATHWAYS */}

        <section className="pathways-section section">
          <div className="container">
            <div className="section-heading pathways-heading">
              <span className="section-eyebrow">
                EDUCATION · TRAINING · DEVELOPMENT
              </span>

              <h2>Explore our education pathways.</h2>

              <p>
                From foundational learning to advanced education and
                practical skills, Gracia provides opportunities for
                learners at different stages of their journey.
              </p>
            </div>

            <div className="pathways-grid">
              {educationLevels.map((level, index) => {
                const Icon = pathwayIcons[index] || BookOpen;
                const pathwayImage = pathwayImages[index];

                return (
                  <motion.article
                    className="pathway-card"
                    key={level.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                    }}
                  >
                    <div className="pathway-card-image">
                      {pathwayImage ? (
                        <img
                          src={pathwayImage}
                          alt={level.title}
                        />
                      ) : (
                        <div className="pathway-image-placeholder">
                          <Icon size={42} />
                          <span>Practical learning</span>
                        </div>
                      )}

                      <span className="pathway-card-number">
                        {level.number}
                      </span>
                    </div>

                    <div className="pathway-card-content">
                      <div className="pathway-card-icon">
                        <Icon size={22} />
                      </div>

                      <span className="pathway-card-subtitle">
                        {level.subtitle}
                      </span>

                      <h3>{level.title}</h3>

                      <p>{level.description}</p>

                      <Link
                        to={`/academics#${level.id}`}
                        className="text-link"
                      >
                        Discover pathway
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="pathways-footer">
              <Link to="/academics" className="outline-button">
                Explore all academics
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* ANNOUNCEMENTS AND IMPORTANT NOTICES */}

        <section className="home-announcements-section section">
          <div className="container">
            <div className="home-announcements-heading">
              <div>
                <span className="section-eyebrow">
                  STAY INFORMED
                </span>

                <h2>Announcements & important notices.</h2>

                <p>
                  Helpful institutional information for prospective
                  learners, students, parents and the wider Gracia
                  community.
                </p>
              </div>

              <div
                className="home-announcements-mark"
                aria-hidden="true"
              >
                <Bell size={25} />
                <span>INFORMATION DESK</span>
              </div>
            </div>

            <div className="home-announcements-grid">
              {homepageAnnouncements.map(
                (announcement, index) => {
                  const Icon = announcement.icon;

                  return (
                    <motion.article
                      className={`home-announcement-card ${
                        index === 0 ? "featured" : ""
                      }`}
                      key={announcement.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.05,
                      }}
                    >
                      <div className="home-announcement-topline">
                        <span>{announcement.category}</span>
                        <Icon size={21} />
                      </div>

                      <span className="home-announcement-priority">
                        {announcement.priority}
                      </span>

                      <h3>{announcement.title}</h3>

                      <p>{announcement.description}</p>

                      <Link
                        to={announcement.link}
                        className="text-link"
                      >
                        {announcement.action}
                        <ArrowRight size={16} />
                      </Link>
                    </motion.article>
                  );
                }
              )}
            </div>

            <p className="home-announcements-footnote">
              Official dates, deadlines and event notices will be
              published here when confirmed by the institution.
            </p>
          </div>
        </section>

        {/* INTRODUCTION */}

        <section className="intro-section section">
          <div className="container intro-grid">
            <div className="intro-heading">
              <span className="section-eyebrow">WHO WE ARE</span>

              <h2>
                Learning today.
                <span> Leading tomorrow.</span>
              </h2>
            </div>

            <div className="intro-content">
              <p>
                Gracia Education Hub is committed to making quality
                education and practical training accessible to students
                and professionals. We provide opportunities that support
                academic development, personal growth and the acquisition
                of relevant skills.
              </p>

              <Link to="/about" className="text-link">
                Learn more about us
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            MESSAGE FROM THE CHIEF EXECUTIVE OFFICER
            Positioned immediately after WHO WE ARE
        ===================================================== */}

        <section className="ceo-message-section section">
          <div className="container">
            <motion.div
              className="ceo-message-layout"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              {/* CEO PHOTOGRAPH */}

              <div className="ceo-message-image">
                <img
                  src={ceoImage}
                  alt="Hastings Bwanali Taombe, Chief Executive Officer of Gracia Education Hub"
                />

                <div className="ceo-image-caption">
                  <span>GRACIA EDUCATION HUB</span>
                  <strong>
                    Office of the Chief Executive Officer
                  </strong>
                </div>
              </div>

              {/* CEO REMARKS */}

              <div className="ceo-message-content">
                <span className="section-eyebrow">
                  A MESSAGE FROM OUR LEADERSHIP
                </span>

                <span className="ceo-message-label">
                  CHIEF EXECUTIVE OFFICER
                </span>

                <h2>
                  Building opportunities.
                  <span> Transforming lives.</span>
                </h2>

                <div className="ceo-quote-mark" aria-hidden="true">
                  “
                </div>

                <blockquote>
                  At Gracia Education Hub, we believe that education is
                  one of the most powerful foundations for personal
                  development and meaningful progress.

                  <br />
                  <br />

                  Our commitment is to make quality education, relevant
                  training and practical skills accessible to learners
                  and professionals. We aim to create opportunities that
                  equip individuals with knowledge, confidence and
                  capabilities they can apply in their communities,
                  workplaces and everyday lives.

                  <br />
                  <br />

                  As we continue developing Gracia Education Hub, we
                  remain guided by integrity, inclusion, hard work,
                  excellence and innovation. We welcome learners,
                  educators, partners and the wider community to be part
                  of this journey.

                  <br />
                  <br />

                  Together, let us make learning meaningful and turn
                  knowledge into positive action.
                </blockquote>

                <div className="ceo-message-signature">
                  <div className="ceo-signature-line" />

                  <div>
                    <h3>Hastings Bwanali Taombe</h3>
                    <p>Chief Executive Officer</p>
                    <span>Gracia Education Hub</span>
                  </div>
                </div>

                <Link to="/about" className="text-link">
                  Learn more about Gracia
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MISSION AND VISION */}

        <section className="purpose-section section">
          <div className="container">
            <div className="section-heading purpose-heading">
              <span className="section-eyebrow">
                OUR PURPOSE
              </span>

              <h2>
                Driven by purpose.
                <span> Guided by values.</span>
              </h2>

              <p>
                Our work is guided by a commitment to meaningful
                education, personal development and positive impact.
              </p>
            </div>

            <div className="purpose-grid">
              <motion.article
                className="purpose-card mission-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="purpose-card-top">
                  <span className="purpose-number">01</span>

                  <div className="purpose-icon">
                    <Target size={26} strokeWidth={1.7} />
                  </div>
                </div>

                <span className="purpose-label">
                  OUR MISSION
                </span>

                <h3>Why we exist</h3>

                <div className="purpose-divider" />

                <p>{siteContent.mission.description}</p>

                <span className="purpose-bottom-text">
                  OUR COMMITMENT TO LEARNING
                </span>
              </motion.article>

              <motion.article
                className="purpose-card vision-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                <div className="purpose-card-top">
                  <span className="purpose-number">02</span>

                  <div className="purpose-icon">
                    <Eye size={26} strokeWidth={1.7} />
                  </div>
                </div>

                <span className="purpose-label">
                  OUR VISION
                </span>

                <h3>Where we are going</h3>

                <div className="purpose-divider" />

                <p>{siteContent.vision.description}</p>

                <span className="purpose-bottom-text">
                  OUR VISION FOR THE FUTURE
                </span>
              </motion.article>
            </div>
          </div>
        </section>

        {/* FOCUS AREAS */}

        <section className="focus-section section">
          <div className="container">
            <div className="focus-heading-layout">
              <div className="focus-heading-main">
                <span className="section-eyebrow">
                  WHAT WE DO
                </span>

                <h2>
                  Building knowledge and
                  <span> practical capabilities.</span>
                </h2>
              </div>

              <p className="focus-heading-description">
                We focus on academic learning, professional development
                and practical skills that can be applied in everyday life.
                Our areas of focus encourage learners to build useful
                abilities for personal and professional growth.
              </p>
            </div>

            <div className="focus-grid">
              {siteContent.focusAreas.map((area, index) => {
                const Icon =
                  focusIcons[area.toLowerCase()] || BookOpen;

                return (
                  <motion.article
                    className="focus-card"
                    key={area}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.045,
                    }}
                  >
                    <div className="focus-card-top">
                      <span className="focus-card-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <ArrowUpRight
                        className="focus-arrow"
                        size={19}
                      />
                    </div>

                    <div className="focus-card-icon">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <h3>{area}</h3>

                    <div className="focus-card-bottom-line" />
                  </motion.article>
                );
              })}
            </div>

            <div className="focus-footer">
              <div>
                <strong>
                  Learning that goes beyond the classroom.
                </strong>
                <p>
                  Explore our education pathways and discover
                  opportunities for growth.
                </p>
              </div>

              <Link to="/academics" className="focus-button">
                Explore academics
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}

        <section className="values-section section">
          <div className="container">
            <div className="values-heading-layout">
              <div className="values-intro">
                <span className="section-eyebrow">
                  WHAT WE STAND FOR
                </span>

                <h2>
                  Our values shape
                  <span> everything we do.</span>
                </h2>
              </div>

              <p className="values-description">
                We believe education should develop more than knowledge.
                It should build character, responsibility and the
                confidence to make a difference.
              </p>
            </div>

            <div className="values-grid">
              {siteContent.values.map((value, index) => {
                const Icon =
                  valueIcons[value.toLowerCase()] || Sparkles;

                return (
                  <motion.article
                    className="value-item"
                    key={value}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                    }}
                  >
                    <div className="value-top">
                      <span className="value-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <ArrowUpRight
                        className="value-arrow"
                        size={19}
                      />
                    </div>

                    <div className="value-icon">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <h3>{value}</h3>

                    <div className="value-bottom-line" />
                  </motion.article>
                );
              })}
            </div>

            <div className="values-footer">
              <span>INTEGRITY</span>
              <span>INCLUSION</span>
              <span>HARD WORK</span>
              <span>EXCELLENCE</span>
              <span>INNOVATION</span>
            </div>
          </div>
        </section>

        {/* LEARNING EXPERIENCE */}

        <section className="home-learning-section section">
          <div className="container">
            <div className="section-heading home-learning-heading">
              <span className="section-eyebrow">
                THE LEARNING EXPERIENCE
              </span>

              <h2>
                Supporting learning in and beyond the classroom.
              </h2>

              <p>
                Education is strengthened by useful resources,
                appropriate technology, practical experiences and
                clear learner support.
              </p>
            </div>

            <div className="home-learning-grid">
              {learningFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <motion.article
                    className="home-learning-card"
                    key={feature.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="home-learning-card-top">
                      <span>{feature.number}</span>
                      <Icon size={24} />
                    </div>

                    <h3>{feature.title}</h3>

                    <p>{feature.description}</p>
                  </motion.article>
                );
              })}
            </div>

            <div className="home-learning-note">
              <div className="home-learning-note-icon">
                <Laptop size={24} />
              </div>

              <div>
                <strong>Digital learning at Gracia</strong>

                <p>
                  The learning environment is designed to make room
                  for digital learning resources and virtual teaching
                  tools, including Moodle for learning management and
                  BigBlueButton for live online classes.
                </p>
              </div>

              <Link to="/academics" className="text-link">
                Explore academics
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* INSTITUTIONAL COMMITMENTS */}

        <section className="home-commitments-section section">
          <div className="container home-commitments-layout">
            <div className="home-commitments-intro">
              <span className="section-eyebrow">
                OUR COMMITMENT
              </span>

              <h2>
                Education with purpose and practical value.
              </h2>

              <p>
                Gracia Education Hub brings together education,
                training and development with an emphasis on
                meaningful learning and opportunities for growth.
              </p>

              <Link to="/about" className="text-link">
                Discover Gracia
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="home-commitments-list">
              {institutionalCommitments.map((item, index) => (
                <article
                  className="home-commitment-item"
                  key={item.title}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight size={19} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING CALL TO ACTION */}

        <section className="closing-section">
          <div className="container closing-content">
            <div className="closing-icon">
              <Heart size={27} />
            </div>

            <span>YOUR JOURNEY STARTS HERE</span>

            <h2>
              Unlock your potential.
              <br />
              Create your impact.
            </h2>

            <p>
              Take the next step towards learning, personal
              development and practical achievement.
            </p>

            <Link
              to="/academics"
              className="closing-button"
            >
              Explore our education pathways
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
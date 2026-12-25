import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Lightbulb,
  BriefcaseBusiness,
  Monitor,
  ChartNoAxesCombined,
  FileText,
  Sprout,
  Factory,
  Palette,
  Handshake,
  Laptop,
  Apple,
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import primaryImage from "../../assets/images/optimized/primary.webp";
import secondaryImage from "../../assets/images/secondary.jfif";
import tertiaryImage from "../../assets/images/tertiary.jfif";
import practicalSkillsImage from "../../assets/images/optimized/practical-skills.webp";

import "./Academics.scss";

const learningLevels = [
  {
    id: "primary",
    number: "01",
    title: "Primary Education",
    subtitle: "Building strong foundations",
    description:
      "A foundation for lifelong learning. Primary education focuses on developing essential knowledge, confidence and the learning habits that support a learner's educational journey.",
    image: primaryImage,
    icon: BookOpen,
    points: [
      "Foundational academic learning",
      "Development of essential knowledge",
      "Learning confidence and curiosity",
      "Positive learning habits and values",
    ],
    offeringTitle: "Subjects Offered",
    offerings: [
      "Primary-level academic subjects",
      "Foundational literacy and numeracy",
      "General knowledge and learner development",
    ],
    responsibility: "Subjects managed by teachers",
  },
  {
    id: "secondary",
    number: "02",
    title: "Secondary Education",
    subtitle: "Strengthening knowledge and potential",
    description:
      "An important stage of academic growth. Secondary education helps learners deepen their understanding, strengthen their abilities and prepare for further education and future opportunities.",
    image: secondaryImage,
    icon: GraduationCap,
    points: [
      "Subject-based academic development",
      "Strengthening analytical thinking",
      "Independent study and problem-solving",
      "Preparation for further learning",
    ],
    offeringTitle: "Subjects Offered",
    offerings: [
      "Secondary-level academic subjects",
      "Subject knowledge and understanding",
      "Analytical thinking and problem-solving",
    ],
    responsibility: "Subjects managed by teachers",
  },
  {
    id: "tertiary",
    number: "03",
    title: "Tertiary Education",
    subtitle: "Advancing knowledge and professional growth",
    description:
      "Learning that supports academic progression and professional development. Tertiary education provides opportunities to develop specialised knowledge and prepare for meaningful participation in the world of work.",
    image: tertiaryImage,
    icon: Lightbulb,
    points: [
      "Advanced academic learning",
      "Professional and career development",
      "Applied knowledge and research",
      "Preparation for professional opportunities",
    ],
    offeringTitle: "Courses Offered",
    offerings: [
      "Data analysis",
      "Computer applications and digital productivity",
      "Professional and career development",
    ],
    responsibility: "Courses managed by tutors",
  },
  {
    id: "skills",
    number: "04",
    title: "Practical Skills Development",
    subtitle: "Turning knowledge into action",
    description:
      "Education goes beyond the classroom. Practical skills development focuses on useful knowledge, hands-on abilities, enterprise and skills that can be applied in everyday life, work and business.",
    image: practicalSkillsImage,
    icon: BriefcaseBusiness,
    points: [
      "Digital and computer literacy",
      "Business and entrepreneurship",
      "Agriculture and manufacturing",
      "Creative and professional skills",
    ],
    offeringTitle: "Courses Offered",
    offerings: [
      "Computer literacy and digital skills",
      "Agriculture: crop growing and animal rearing",
      "Manufacturing",
      "Creative design and Photoshop",
      "Entrepreneurship and investment",
      "Business management",
      "Monitoring and evaluation",
      "Nutrition",
    ],
    responsibility: "Courses managed by tutors",
  },
];

const developmentAreas = [
  {
    title: "Digital and Computer Skills",
    description:
      "Computer basics, digital literacy, data analysis and learning software packages.",
    icon: Monitor,
  },
  {
    title: "Career Development",
    description:
      "Guidance and assistance with job applications and professional opportunities.",
    icon: FileText,
  },
  {
    title: "Agriculture",
    description:
      "Learning opportunities in crop growing and animal rearing.",
    icon: Sprout,
  },
  {
    title: "Manufacturing",
    description:
      "Practical learning and knowledge related to manufacturing.",
    icon: Factory,
  },
  {
    title: "Creative Design",
    description:
      "Creative and digital design skills, including Photoshop.",
    icon: Palette,
  },
  {
    title: "Entrepreneurship and Business",
    description:
      "Entrepreneurship, investment and business management.",
    icon: Handshake,
  },
  {
    title: "Monitoring and Evaluation",
    description:
      "Learning about monitoring, evaluation and programme performance.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Nutrition",
    description:
      "Nutrition-related learning and development opportunities.",
    icon: Apple,
  },
];

const learningPrinciples = [
  {
    number: "01",
    title: "Academic knowledge",
    description:
      "Building understanding, developing intellectual ability and supporting educational progression.",
  },
  {
    number: "02",
    title: "Character and values",
    description:
      "Encouraging integrity, inclusion, hard work, excellence and innovation.",
  },
  {
    number: "03",
    title: "Practical application",
    description:
      "Connecting learning with useful skills, real-world challenges and opportunities.",
  },
];

function Academics() {
  return (
    <div className="academics-page">
      <Navbar />

      <main>
        {/* ACADEMIC HERO */}
        <section className="academics-hero">
          <div className="academics-container academics-hero-content">
            <div className="academics-hero-copy">
              {/* BREADCRUMB: INSIDE THE EXISTING HERO */}
              <nav className="academics-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link>

                <span
                  className="academics-breadcrumb-separator"
                  aria-hidden="true"
                >
                  /
                </span>

                <span aria-current="page">Academics</span>
              </nav>

              <span className="academics-eyebrow">
                <span className="academics-eyebrow-line" />
                EDUCATION · TRAINING · DEVELOPMENT
              </span>

              <h1>
                Learning for
                <span> every stage.</span>
              </h1>

              <p>
                From foundational education to advanced learning and practical
                skills, Gracia Education Hub is committed to making learning
                meaningful, accessible and purposeful.
              </p>

              <div className="academics-hero-actions">
                <a href="#learning-levels" className="academics-primary-link">
                  Explore learning levels
                  <ArrowRight size={18} />
                </a>

                <Link to="/contact" className="academics-secondary-link">
                  Make an enquiry
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            <div className="academics-hero-statement">
              <span className="academics-statement-label">
                OUR EDUCATIONAL COMMITMENT
              </span>

              <p>
                Knowledge with purpose.
                <strong> Impact with action.</strong>
              </p>

              <span className="academics-statement-rule" />

              <span className="academics-statement-caption">
                Learning that develops knowledge, character, values and
                practical ability.
              </span>
            </div>
          </div>

          <div className="academics-hero-bottom">
            <div className="academics-container academics-hero-bottom-inner">
              <span>FOUR LEARNING PATHWAYS</span>
              <span>ONE COMMITMENT TO ALL-ROUNDED EDUCATION</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="academics-introduction">
          <div className="academics-container academics-intro-grid">
            <div className="academics-section-label">
              <span>01 / OUR APPROACH</span>
              <span className="academics-label-line" />
            </div>

            <div className="academics-intro-content">
              <h2>
                Education should prepare people for
                <span> more than examinations.</span>
              </h2>

              <p>
                We believe education should develop the whole person. It
                should build knowledge, shape character, strengthen values and
                provide practical abilities that learners can use in their
                communities, workplaces and everyday lives.
              </p>

              <p>
                Our educational vision is to offer services at all levels and
                incorporate all-rounded education through academic learning,
                character development, values and practical skills.
              </p>
            </div>
          </div>
        </section>

        {/* FOUR LEARNING LEVELS */}
        <section
          className="academics-levels-section"
          id="learning-levels"
        >
          <div className="academics-container">
            <div className="academics-section-heading">
              <div>
                <span className="academics-overline">
                  02 / LEARNING PATHWAYS
                </span>

                <h2>
                  Learning at
                  <span> every level.</span>
                </h2>
              </div>

              <p>
                Explore the four learning pathways through which Gracia
                Education Hub aims to support learners and professionals.
              </p>
            </div>

            <div className="academics-level-list">
              {learningLevels.map((level) => {
                const LevelIcon = level.icon;

                return (
                  <article
                    className="academics-level-card"
                    id={level.id}
                    key={level.id}
                  >
                    <div className="academics-level-image">
                      <img src={level.image} alt={level.title} />

                      <span className="academics-level-number">
                        {level.number}
                      </span>
                    </div>

                    <div className="academics-level-content">
                      <div className="academics-level-kicker">
                        <LevelIcon size={19} />
                        <span>{level.subtitle}</span>
                      </div>

                      <h3>{level.title}</h3>

                      <p className="academics-level-description">
                        {level.description}
                      </p>

                      <ul className="academics-level-points">
                        {level.points.map((point) => (
                          <li key={point}>
                            <span className="academics-list-marker" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      {/* SUBJECTS AND COURSES */}
                      <div className="academics-level-offerings">
                        <h4>{level.offeringTitle}</h4>

                        <ul>
                          {level.offerings.map((offering) => (
                            <li key={offering}>
                              <span className="academics-list-marker" />
                              {offering}
                            </li>
                          ))}
                        </ul>

                        <span className="academics-offering-responsibility">
                          <BookOpen size={16} />
                          {level.responsibility}
                        </span>
                      </div>

                      <Link
                        to="/contact"
                        className="academics-level-link"
                      >
                        Enquire about this pathway
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PRACTICAL LEARNING */}
        <section className="academics-development-section">
          <div className="academics-container">
            <div className="academics-development-heading">
              <div>
                <span className="academics-overline">
                  03 / LEARNING BEYOND THE CLASSROOM
                </span>

                <h2>
                  Knowledge that
                  <span> becomes ability.</span>
                </h2>
              </div>

              <p>
                Our vision of all-rounded education includes learning
                opportunities that connect knowledge with practical life,
                professional development and enterprise.
              </p>
            </div>

            <div className="academics-development-grid">
              {developmentAreas.map((area, index) => {
                const AreaIcon = area.icon;

                return (
                  <article
                    className="academics-development-card"
                    key={area.title}
                  >
                    <div className="academics-development-card-top">
                      <span>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <AreaIcon size={23} />
                    </div>

                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="academics-development-note">
              <div className="academics-development-note-icon">
                <Laptop size={22} />
              </div>

              <div>
                <strong>Additional courses and training</strong>

                <p>
                  The Hub's vision also includes offering courses and training
                  opportunities in areas that support personal, academic and
                  professional development.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ALL-ROUNDED EDUCATION */}
        <section className="academics-rounded-section">
          <div className="academics-container academics-rounded-layout">
            <div className="academics-rounded-intro">
              <span className="academics-overline">
                04 / ALL-ROUNDED EDUCATION
              </span>

              <h2>
                Developing the
                <span> whole person.</span>
              </h2>

              <p>
                Education is most meaningful when knowledge is supported by
                good character, strong values and the ability to put learning
                into practice.
              </p>
            </div>

            <div className="academics-principles">
              {learningPrinciples.map((principle) => (
                <article
                  className="academics-principle"
                  key={principle.number}
                >
                  <span>{principle.number}</span>

                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="academics-values-section">
          <div className="academics-container academics-values-layout">
            <div>
              <span className="academics-overline">
                05 / THE VALUES THAT GUIDE US
              </span>

              <h2>
                Learning with
                <span> purpose and integrity.</span>
              </h2>

              <p>
                Our work is guided by values that shape how we learn, teach,
                work and contribute to society.
              </p>
            </div>

            <div className="academics-values-list">
              {[
                "Integrity",
                "Inclusion",
                "Hard work",
                "Excellence",
                "Innovation",
              ].map((value, index) => (
                <div className="academics-value-item" key={value}>
                  <span>0{index + 1}</span>
                  <strong>{value}</strong>
                  <ArrowUpRight size={17} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING CALL TO ACTION */}
        <section className="academics-cta">
          <div className="academics-container academics-cta-inner">
            <div className="academics-cta-copy">
              <span>YOUR LEARNING JOURNEY STARTS HERE</span>

              <h2>
                Take the next step
                <br />
                in your education.
              </h2>

              <p>
                Discover learning opportunities at Gracia Education Hub and
                get in touch with our team for further information.
              </p>
            </div>

            <Link to="/contact" className="academics-cta-link">
              Contact Gracia
              <ArrowRight size={19} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Academics;
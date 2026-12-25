
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Palette,
  ShieldCheck,
  BarChart3,
  Layers3,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import mpambaImage from "../../assets/images/mp.jfif";
import nationalBankImage from "../../assets/images/nb.jfif";
import airtelImage from "../../assets/images/Ar.jfif";

import "./Subscriptions.scss";

const exchangeRate = 1734.06;

const dataPackages = [
  {
    name: "SPSS: Basics to Analysis",
    duration: "3 hours",
    price: 25000,
    usd: 14.42,
    hourly: 8333.33,
    description:
      "An individual learning session covering SPSS fundamentals through to practical data analysis.",
    topics: [
      "SPSS interface and fundamentals",
      "Data entry and preparation",
      "Descriptive statistics",
      "Practical data analysis",
    ],
    payment: "One payment for the 3-hour session.",
  },
  {
    name: "STATA Data Analysis",
    duration: "3 hours",
    price: 30000,
    usd: 17.30,
    hourly: 10000,
    description:
      "Practical STATA training focused on preparing and analysing research data for academic work.",
    topics: [
      "Data cleaning and preparation",
      "Data visualisation and graphs",
      "Regression analysis",
      "Thesis-related data analysis",
    ],
    payment: "One payment for the 3-hour session.",
    featured: true,
  },
  {
    name: "R Studio From Zero",
    duration: "3 hours",
    price: 35000,
    usd: 20.18,
    hourly: 11666.67,
    description:
      "An introductory practical session designed to help learners begin using R for data analysis.",
    topics: [
      "Getting started with R Studio",
      "Importing datasets",
      "Cleaning and preparing data",
      "Graphs and statistical analysis",
    ],
    payment: "One payment for the 3-hour session.",
  },
];

const comboPackages = [
  {
    name: "STATA + R Comparison",
    duration: "3 sessions · 6 hours",
    price: 65000,
    usd: 37.48,
    sessionPrice: 21666.67,
    sessionUsd: 12.49,
    description:
      "Compare two statistical tools through practical sessions and understand their applications in data analysis.",
  },
  {
    name: "STATA + SPSS",
    duration: "3 sessions · 6 hours",
    price: 65000,
    usd: 37.48,
    sessionPrice: 21666.67,
    sessionUsd: 12.49,
    description:
      "Develop practical experience using STATA and SPSS for research data preparation and analysis.",
  },
];

const designPackages = [
  {
    name: "Beginner Crash",
    duration: "2 weeks",
    hours: "10 hours",
    price: 40000,
    usd: 23.07,
    description:
      "A practical introduction to graphic design and essential Photoshop skills.",
    topics: [
      "Interface and layers",
      "Cropping and photo retouching",
      "Working with text",
      "Saving designs for print and social media",
    ],
    schedule: [
      {
        label: "Daily payment",
        amount: "MWK 4,000",
        usd: "$2.31",
        detail: "1 hour per day across 10 learning days.",
      },
      {
        label: "Weekly payment",
        amount: "MWK 20,000",
        usd: "$11.53",
        detail: "One payment per week for 2 weeks.",
      },
    ],
  },
  {
    name: "Full Photoshop Pro",
    duration: "1 month",
    hours: "20 hours",
    price: 80000,
    usd: 46.13,
    description:
      "Build on the essential skills and learn more advanced graphic design techniques.",
    topics: [
      "Everything in Beginner Crash",
      "Advanced masking techniques",
      "Photo compositing",
      "Flyer and poster design",
      "Logo design",
    ],
    schedule: [
      {
        label: "Monthly payment",
        amount: "MWK 80,000",
        usd: "$46.13",
        detail: "Full one-month training package.",
      },
    ],
  },
  {
    name: "Full Graphic Design Bundle",
    duration: "2 months",
    hours: "Two-month programme",
    price: 95000,
    usd: 54.78,
    registration: 5000,
    registrationUsd: 2.88,
    description:
      "A combined Photoshop and Canva programme for learners who want broader graphic design skills.",
    topics: [
      "Photoshop training",
      "Canva training",
      "Practical graphic design",
      "Design projects and applications",
    ],
    schedule: [
      {
        label: "First payment",
        amount: "MWK 52,500",
        usd: "$30.27",
        detail: "First month's tuition (MWK 47,500) plus registration (MWK 5,000).",
      },
      {
        label: "Second payment",
        amount: "MWK 47,500",
        usd: "$27.39",
        detail: "Second month's tuition.",
      },
    ],
  },
];

const paymentOptions = [
  {
    name: "TNM Mpamba",
    category: "Mobile Money",
    description:
      "Use your TNM Mpamba account to make your training or subscription payment.",
    image: mpambaImage,
    className: "mpamba",
  },
  {
    name: "Airtel Money",
    category: "Mobile Money",
    description:
      "Pay conveniently for your Gracia training package using Airtel Money.",
    image: airtelImage,
    className: "airtel",
  },
  {
    name: "National Bank",
    category: "Bank Payment",
    description:
      "Use National Bank of Malawi as a banking option for your payment.",
    image: nationalBankImage,
    className: "national-bank",
  },
];

function CurrencyPrice({
  mwk,
  usd,
  compact = false,
}: {
  mwk: number;
  usd: number;
  compact?: boolean;
}) {
  return (
    <div className={`training-price ${compact ? "training-price-compact" : ""}`}>
      <div className="training-price-usd">
        <span>USD</span>
        <strong>${usd.toFixed(2)}</strong>
      </div>

      <div className="training-price-mwk">
        <span>MWK</span>
        <strong>{mwk.toLocaleString("en-US")}</strong>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="subscription-section-heading">
      <span className="subscription-label">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Subscriptions() {
  return (
    <div className="subscriptions-page">
      <Navbar />

      <main>
        {/* PAGE HERO */}
        <section className="subscription-hero">
          <div className="container subscription-hero-content">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="subscription-eyebrow">
                EDUCATION · TRAINING · DEVELOPMENT
              </span>

              <h1>
                Invest in your
                <span> learning journey.</span>
              </h1>

              <p>
                Develop practical skills through individual training and
                specialised learning programmes. Choose a package that
                matches your learning goals, schedule and budget.
              </p>

              <div className="subscription-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>Training &amp; Packages</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* DATA ANALYSIS */}
        <section className="training-section section" id="data-analysis">
          <div className="container">
            <SectionHeading
              eyebrow="ONE-ON-ONE TRAINING"
              title="Data analysis packages."
              description="Receive individual practical guidance in statistical software, data preparation and research analysis."
            />

            <div className="training-grid">
              {dataPackages.map((item, index) => (
                <motion.article
                  className={`training-card ${
                    item.featured ? "training-card-featured" : ""
                  }`}
                  key={item.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  {item.featured && (
                    <span className="training-popular">FEATURED PACKAGE</span>
                  )}

                  <div className="training-card-icon">
                    <BarChart3 size={24} />
                  </div>

                  <span className="training-duration">
                    <Clock3 size={15} />
                    {item.duration}
                  </span>

                  <h3>{item.name}</h3>
                  <p className="training-description">{item.description}</p>

                  <CurrencyPrice mwk={item.price} usd={item.usd} />

                  <div className="training-rate">
                    <span>Hourly equivalent</span>
                    <strong>
                      MWK {item.hourly.toLocaleString("en-US", {
                        maximumFractionDigits: 2,
                      })}{" "}
                      <span>
                        (USD ${(item.hourly / exchangeRate).toFixed(2)})
                      </span>
                    </strong>
                  </div>

                  <div className="training-card-divider" />

                  <h4>What you will cover</h4>
                  <ul className="training-features">
                    {item.topics.map((topic) => (
                      <li key={topic}>
                        <CheckCircle2 size={16} />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="training-payment-note">
                    <CalendarDays size={17} />
                    <span>{item.payment}</span>
                  </div>

                  <Link to="/contact" className="training-button">
                    Enquire about this package
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              ))}
            </div>

            <div className="combo-section">
              <div className="combo-heading">
                <div>
                  <span className="subscription-label">SAVE WITH A COMBO</span>
                  <h3>Combined data analysis training.</h3>
                </div>
                <p>
                  Learn with more than one statistical tool through a
                  structured series of practical sessions.
                </p>
              </div>

              <div className="combo-grid">
                {comboPackages.map((item, index) => (
                  <motion.article
                    className="combo-card"
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="combo-card-top">
                      <Layers3 size={22} />
                      <span>{item.duration}</span>
                    </div>

                    <h4>{item.name}</h4>
                    <p>{item.description}</p>

                    <CurrencyPrice mwk={item.price} usd={item.usd} />

                    <div className="combo-installment">
                      <span>Payment per session</span>
                      <strong>
                        MWK{" "}
                        {item.sessionPrice.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </strong>
                      <small>USD ${item.sessionUsd.toFixed(2)} · 3 equal payments</small>
                    </div>

                    <Link to="/contact" className="training-button">
                      Enquire about this package
                      <ArrowRight size={17} />
                    </Link>
                  </motion.article>
                ))}
              </div>

              <p className="training-small-note">
                Each combination package covers 6 training hours across
                3 sessions. The session instalment is calculated by dividing
                the total package fee equally across the 3 sessions.
              </p>
            </div>
          </div>
        </section>

        {/* GRAPHIC DESIGN */}
        <section className="training-section design-training-section section" id="graphic-design">
          <div className="container">
            <SectionHeading
              eyebrow="CREATIVE SKILLS DEVELOPMENT"
              title="Graphic design packages."
              description="Develop creative and practical design skills through structured Photoshop and Canva training."
            />

            <div className="training-grid design-training-grid">
              {designPackages.map((item, index) => (
                <motion.article
                  className={`training-card design-training-card ${
                    index === 2 ? "training-card-featured" : ""
                  }`}
                  key={item.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  {index === 2 && (
                    <span className="training-popular">COMPLETE BUNDLE</span>
                  )}

                  <div className="training-card-icon">
                    <Palette size={24} />
                  </div>

                  <span className="training-duration">
                    <CalendarDays size={15} />
                    {item.duration} · {item.hours}
                  </span>

                  <h3>{item.name}</h3>
                  <p className="training-description">{item.description}</p>

                  <CurrencyPrice mwk={item.price} usd={item.usd} />

                  {item.registration && (
                    <div className="registration-fee">
                      <span>One-time registration fee</span>
                      <strong>
                        MWK {item.registration.toLocaleString("en-US")} ·
                        USD ${item.registrationUsd?.toFixed(2)}
                      </strong>
                      <small>
                        Total including registration: MWK 100,000 · USD $57.66
                      </small>
                    </div>
                  )}

                  <div className="training-card-divider" />

                  <h4>What you will cover</h4>
                  <ul className="training-features">
                    {item.topics.map((topic) => (
                      <li key={topic}>
                        <CheckCircle2 size={16} />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="training-schedule">
                    <h4>Payment schedule</h4>

                    {item.schedule.map((payment) => (
                      <div className="schedule-row" key={payment.label}>
                        <div className="schedule-row-heading">
                          <strong>{payment.label}</strong>
                          <span>{payment.amount}</span>
                        </div>
                        <div className="schedule-row-usd">{payment.usd}</div>
                        <p>{payment.detail}</p>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="training-button">
                    Enquire about this package
                    <ArrowRight size={17} />
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING EXPLANATION */}
        <section className="pricing-guidance-section">
          <div className="container pricing-guidance">
            <div className="pricing-guidance-icon">
              <GraduationCap size={27} />
            </div>

            <div>
              <span className="subscription-label">UNDERSTANDING YOUR FEES</span>
              <h2>Clear prices. Flexible payment arrangements.</h2>
              <p>
                Package prices represent the full training fee unless a
                payment schedule is shown. Daily, weekly and monthly
                instalments are calculated from the actual duration and
                total package cost. Please contact our team to confirm
                your training schedule before making a payment.
              </p>
            </div>
          </div>
        </section>

        {/* PAYMENT OPTIONS */}
        <section className="payment-section section" id="payments">
          <div className="container">
            <div className="payment-heading">
              <div>
                <span className="subscription-label">
                  CONVENIENT PAYMENT
                </span>
                <h2>How would you like to pay?</h2>
              </div>

              <p>
                Gracia Education Hub provides different payment options
                to make enrolling in a training package more convenient.
                Choose from the available mobile money and banking options.
              </p>
            </div>

            <div className="payment-grid">
              {paymentOptions.map((payment, index) => (
                <motion.article
                  className="payment-card"
                  key={payment.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <div className={`payment-brand-icon ${payment.className}`}>
                    <img
                      src={payment.image}
                      alt={`${payment.name} payment logo`}
                    />
                  </div>

                  <div className="payment-card-content">
                    <span className="payment-category">{payment.category}</span>
                    <h3>{payment.name}</h3>
                    <p>{payment.description}</p>
                  </div>

                  <ArrowRight size={20} className="payment-card-arrow" />
                </motion.article>
              ))}
            </div>

            <div className="payment-information">
              <div className="payment-information-icon">
                <ShieldCheck size={27} />
              </div>

              <div>
                <h3>Need payment assistance?</h3>
                <p>
                  Contact our team to confirm the correct payment details,
                  discuss your training schedule and receive guidance on
                  completing your payment. Always verify payment information
                  before sending money.
                </p>

                <Link to="/contact" className="payment-contact-link">
                  Contact Gracia Education Hub
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING SECTION */}
        <section className="subscription-closing">
          <div className="container subscription-closing-content">
            <span className="subscription-label">
              YOUR LEARNING JOURNEY STARTS HERE
            </span>

            <h2>
              Make learning
              <span> part of your future.</span>
            </h2>

            <p>
              Take the next step towards developing your knowledge,
              abilities and practical skills.
            </p>

            <Link to="/academics" className="subscription-closing-button">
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

export default Subscriptions;

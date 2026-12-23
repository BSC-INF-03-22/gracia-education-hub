
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import mpambaImage from "../../assets/images/mp.jfif";
import nationalBankImage from "../../assets/images/nb.jfif";
import airtelImage from "../../assets/images/Ar.jfif";

import "./Subscriptions.scss";

const subscriptionPlans = [
  {
    name: "Day Pass",
    duration: "1 day",
    price: "500",
    description: "A flexible option for short-term learning access.",
    icon: CalendarDays,
    features: [
      "One-day subscription",
      "Affordable learning access",
      "Suitable for short-term learning",
    ],
  },
  {
    name: "Weekly Pass",
    duration: "7 days",
    price: "2,000",
    description: "More time to learn, practise and develop your skills.",
    icon: CalendarDays,
    features: [
      "Seven-day subscription",
      "Flexible learning period",
      "More time for learning activities",
    ],
    popular: true,
  },
  {
    name: "Monthly Pass",
    duration: "30 days",
    price: "7,500",
    description: "A convenient option for continued learning and development.",
    icon: CalendarDays,
    features: [
      "Monthly subscription",
      "Extended learning period",
      "Suitable for consistent learning",
    ],
  },
];

const paymentOptions = [
  {
    name: "TNM Mpamba",
    category: "Mobile Money",
    description:
      "Use your TNM Mpamba account to make your subscription payment.",
    image: mpambaImage,
    className: "mpamba",
  },
  {
    name: "Airtel Money",
    category: "Mobile Money",
    description:
      "Pay for your Gracia subscription conveniently using Airtel Money.",
    image: airtelImage,
    className: "airtel",
  },
  {
    name: "National Bank",
    category: "Bank Payment",
    description:
      "Use National Bank of Malawi as a banking option for your subscription.",
    image: nationalBankImage,
    className: "national-bank",
  },
];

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
                AFFORDABLE LEARNING · FLEXIBLE ACCESS
              </span>

              <h1>
                Invest in your
                <span> learning journey.</span>
              </h1>

              <p>
                Choose a subscription that works for you. Gracia Education
                Hub offers flexible subscription periods designed to make
                learning more accessible.
              </p>

              <div className="subscription-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>Subscriptions</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SUBSCRIPTION PLANS */}
        <section className="subscription-plans section">
          <div className="container">
            <div className="subscription-section-heading">
              <span className="subscription-label">
                OUR SUBSCRIPTION PLANS
              </span>

              <h2>Simple plans. Affordable learning.</h2>

              <p>
                Select a subscription period that suits your learning
                needs and budget.
              </p>
            </div>

            <div className="subscription-grid">
              {subscriptionPlans.map((plan, index) => {
                const Icon = plan.icon;

                return (
                  <motion.article
                    id={
                      plan.duration === "1 day"
                        ? "day"
                        : plan.duration === "7 days"
                          ? "weekly"
                          : "monthly"
                    }
                    className={`subscription-card ${
                      plan.popular ? "subscription-card-featured" : ""
                    }`}
                    key={plan.name}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                  >
                    {plan.popular && (
                      <div className="subscription-popular">
                        POPULAR CHOICE
                      </div>
                    )}

                    <div className="subscription-card-top">
                      <div className="subscription-plan-icon">
                        <Icon size={25} strokeWidth={1.8} />
                      </div>

                      <span className="subscription-duration">
                        {plan.duration}
                      </span>
                    </div>

                    <h3>{plan.name}</h3>

                    <p className="subscription-description">
                      {plan.description}
                    </p>

                    <div className="subscription-price">
                      <span className="subscription-currency">MWK</span>
                      <strong>{plan.price}</strong>
                    </div>

                    <span className="subscription-period">
                      Per{" "}
                      {plan.duration === "1 day"
                        ? "day"
                        : plan.duration === "7 days"
                          ? "week"
                          : "month"}
                    </span>

                    <div className="subscription-divider" />

                    <ul className="subscription-features">
                      {plan.features.map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={17} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to="/contact" className="subscription-button">
                      Enquire about this plan
                      <ArrowRight size={17} />
                    </Link>
                  </motion.article>
                );
              })}
            </div>

            <p className="subscription-note">
              Choose the subscription period that best suits your needs.
              Contact Gracia Education Hub if you need assistance.
            </p>
          </div>
        </section>

        {/* PAYMENT OPTIONS */}
        <section
          className="payment-section section"
          id="payments"
        >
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
                to make subscribing more convenient. Choose from the
                available mobile money and banking options.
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
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                  }}
                >
                  <div className={`payment-brand-icon ${payment.className}`}>
                    <img
                      src={payment.image}
                      alt={`${payment.name} payment logo`}
                    />
                  </div>

                  <div className="payment-card-content">
                    <span className="payment-category">
                      {payment.category}
                    </span>

                    <h3>{payment.name}</h3>

                    <p>{payment.description}</p>
                  </div>

                  <ArrowRight
                    size={20}
                    className="payment-card-arrow"
                  />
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
                  Contact our team to confirm the correct payment details
                  and receive guidance on completing your subscription.
                  Always verify payment information before sending money.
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

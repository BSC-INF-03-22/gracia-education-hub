
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Handshake,
  GraduationCap,
  Laptop,
  BriefcaseBusiness,
  BookOpen,
  CheckCircle2,
  Phone,
  Mail,
  Copy,
  Smartphone,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import partnershipHero from "../../assets/images/partnership-hero.webp";
import airtelImage from "../../assets/images/Ar.jfif";
import mpambaImage from "../../assets/images/mp.jfif";
import nationalBankImage from "../../assets/images/nb.jfif";

import "./Partnerships.scss";

/* =========================================================
   PAYMENT INFORMATION
========================================================= */

const paymentMethods = [
  {
    name: "Airtel Money",
    number: "10013474",
    type: "Mobile Money",
    image: airtelImage,
    className: "airtel",
  },
  {
    name: "TNM Mpamba",
    number: "3207982",
    type: "Mobile Money",
    image: mpambaImage,
    className: "tnm",
  },
  {
    name: "National Bank",
    number: "10011431336",
    type: "Bank Account",
    image: nationalBankImage,
    className: "nb",
  },
];

/* =========================================================
   PARTNERSHIP OPPORTUNITIES
========================================================= */

const opportunities = [
  {
    number: "01",
    title: "Educational Partnerships",
    description:
      "Collaborate with Gracia to improve access to quality education, learning resources and academic opportunities.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Technology Partnerships",
    description:
      "Support digital learning, technology access, ICT infrastructure and practical digital skills development.",
    icon: Laptop,
  },
  {
    number: "05",
    title: "Internship and Employment",
    description:
      "Create opportunities for learners through internships, mentorship, workplace exposure and employment pathways.",
    icon: BriefcaseBusiness,
  },
  {
    number: "06",
    title: "Resource Partnerships",
    description:
      "Contribute learning materials, equipment, facilities, professional expertise and other resources that support our work.",
    icon: BookOpen,
  },
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Partnerships() {
  const [partnerName, setPartnerName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [partnerEmail, setPartnerEmail] = useState("");
  const [partnerPhone, setPartnerPhone] = useState("");
  const [partnershipType, setPartnershipType] = useState("");
  const [partnerMessage, setPartnerMessage] = useState("");

  const [copiedNumber, setCopiedNumber] = useState("");

  const contactNumber = "265886288400";

  /* =========================================================
     COPY PAYMENT DETAILS DIRECTLY TO CLIPBOARD
  ========================================================= */

  const copyPaymentDetails = async (number: string) => {
    try {
      // Modern clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(number);
      } else {
        // Fallback for browsers without Clipboard API support
        const textArea = document.createElement("textarea");

        textArea.value = number;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        textArea.setAttribute("readonly", "");

        document.body.appendChild(textArea);

        textArea.focus();
        textArea.select();

        const successful = document.execCommand("copy");

        document.body.removeChild(textArea);

        if (!successful) {
          throw new Error("Clipboard copy failed");
        }
      }

      // Update button instead of displaying a browser popup
      setCopiedNumber(number);

      // Automatically restore the button after 2 seconds
      window.setTimeout(() => {
        setCopiedNumber((current) =>
          current === number ? "" : current
        );
      }, 2000);

    } catch (error) {
      console.error("Clipboard error:", error);
      setCopiedNumber("");
    }
  };

  /* =========================================================
     PARTNERSHIP ENQUIRY
  ========================================================= */

  const handlePartnershipSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !partnerName.trim() ||
      !partnerPhone.trim() ||
      !partnershipType ||
      !partnerMessage.trim()
    ) {
      window.alert("Please complete all required fields.");
      return;
    }

    const message = `
Hello Gracia Education Hub,

I am interested in establishing a partnership.

Contact person: ${partnerName}
Organisation: ${organisation.trim() || "Not provided"}
Email: ${partnerEmail || "Not provided"}
Phone: ${partnerPhone}
Partnership interest: ${partnershipType}

Proposal / Message:
${partnerMessage}

I look forward to discussing possible collaboration opportunities.

Thank you.
    `.trim();

    window.open(
      `https://wa.me/${contactNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <Navbar />

      <main className="partnerships-page">

        {/* =================================================
            HERO SECTION
        ================================================= */}

        <section
          className="partnership-hero"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(16, 45, 34, 0.96) 0%,
                rgba(16, 45, 34, 0.86) 38%,
                rgba(16, 45, 34, 0.18) 75%,
                rgba(16, 45, 34, 0.08) 100%
              ),
              url(${partnershipHero})
            `,
          }}
        >
          <div className="container partnership-hero-inner">
            <div className="partnership-hero-content">

              <div className="partnership-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>Partnerships</span>
              </div>

              <span className="partnership-eyebrow">
                <Handshake size={16} />
                PARTNERSHIPS & COMMUNITY SUPPORT
              </span>

              <h1>
                Together, We Can
                <span> Create Greater Opportunities.</span>
              </h1>

              <p>
                At Gracia Education Hub, we believe meaningful progress
                happens when people and organisations work together.
                Partner with us or make a contribution towards education,
                training and community development.
              </p>

              <div className="partnership-hero-actions">
                <a
                  href="#opportunities"
                  className="partnership-btn primary"
                >
                  Explore Partnerships
                  <ArrowRight size={18} />
                </a>

                <a
                  href="#donations"
                  className="partnership-btn secondary"
                >
                  <Heart size={17} />
                  Make a Donation
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* =================================================
            INTRODUCTION
        ================================================= */}

        <section className="partnership-intro section-padding">
          <div className="container partnership-intro-grid">

            <div>
              <span className="section-kicker">
                WORKING TOGETHER
              </span>

              <h2>
                Progress is stronger
                <span> when we work together.</span>
              </h2>
            </div>

            <div className="partnership-intro-text">
              <p>
                Gracia Education Hub welcomes individuals, businesses,
                educational institutions, development organisations and
                other stakeholders who share our commitment to education,
                training and development.
              </p>

              <p>
                Through partnerships and donations, we aim to strengthen
                learning opportunities, support practical skills
                development and contribute to positive community change.
              </p>
            </div>

          </div>
        </section>

        {/* =================================================
            PARTNERSHIP OPPORTUNITIES
        ================================================= */}

        <section
          className="partnership-opportunities section-padding"
          id="opportunities"
        >
          <div className="container">

            <div className="section-heading">
              <span className="section-kicker">
                WAYS TO COLLABORATE
              </span>

              <h2>
                Explore partnership
                <span> opportunities.</span>
              </h2>

              <p>
                There are different ways to work with Gracia Education Hub.
                Choose an area that aligns with your organisation's goals
                and interests.
              </p>
            </div>

            <div className="opportunities-grid">
              {opportunities.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="opportunity-card"
                    key={item.number}
                  >
                    <div className="opportunity-card-top">
                      <span>{item.number}</span>

                      <div className="opportunity-icon">
                        <Icon size={26} />
                      </div>
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <a href="#enquiry">
                      Discuss this opportunity
                      <ArrowUpRight size={16} />
                    </a>
                  </article>
                );
              })}
            </div>

          </div>
        </section>

        {/* =================================================
            IMPACT SECTION
        ================================================= */}

        <section
          className="partnership-impact section-padding"
          id="impact"
        >
          <div className="container partnership-impact-inner">

            <div className="impact-content">
              <span className="section-kicker">
                THE VALUE OF YOUR SUPPORT
              </span>

              <h2>
                Your support can
                <span> make a difference.</span>
              </h2>

              <p>
                Contributions and partnerships can help strengthen the
                resources, opportunities and programmes that support
                Gracia's educational and development mission.
              </p>

              <a
                href="#donations"
                className="partnership-btn light"
              >
                Support Our Mission
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="impact-list">

              <div className="impact-list-item">
                <CheckCircle2 size={22} />
                <span>
                  Learning resources and educational materials
                </span>
              </div>

              <div className="impact-list-item">
                <CheckCircle2 size={22} />
                <span>
                  Digital learning and technology access
                </span>
              </div>

              <div className="impact-list-item">
                <CheckCircle2 size={22} />
                <span>
                  Practical and professional skills development
                </span>
              </div>

              <div className="impact-list-item">
                <CheckCircle2 size={22} />
                <span>
                  Community education and development initiatives
                </span>
              </div>

              <div className="impact-list-item">
                <CheckCircle2 size={22} />
                <span>
                  Institutional resources and programme support
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* =================================================
            DONATION / PAYMENT SECTION
        ================================================= */}

        <section
          className="partnership-donations section-padding"
          id="donations"
        >
          <div className="container">

            <div className="section-heading">
              <span className="section-kicker">
                SUPPORT GRACIA EDUCATION HUB
              </span>

              <h2>
                Every contribution
                <span> matters.</span>
              </h2>

              <p>
                Your generosity can help support education, training and
                community development. You can contribute an amount of
                your choice using any of the payment methods below.
              </p>
            </div>

            <div className="donation-payment-panel">

              <div className="donation-panel-heading">
                <div className="donation-heading-icon">
                  <Smartphone size={23} />
                </div>

                <div>
                  <span>AVAILABLE PAYMENT METHODS</span>
                  <h3>Make your contribution</h3>
                </div>
              </div>

              <div className="donation-account-name">
                <span>ACCOUNT NAME</span>
                <strong>Bright Chifwenthe</strong>
              </div>

              <div className="donation-methods">
                {paymentMethods.map((method) => (
                  <article
                    className={`donation-method ${method.className}`}
                    key={method.name}
                  >
                    <div className="donation-method-image">
                      <img
                        src={method.image}
                        alt={`${method.name} payment`}
                      />
                    </div>

                    <div className="donation-method-info">
                      <strong>{method.name}</strong>
                      <span>{method.type}</span>
                    </div>

                    <div className="donation-account-number">
                      <strong>{method.number}</strong>

                      <button
                        type="button"
                        aria-label={
                          copiedNumber === method.number
                            ? `${method.name} account number copied`
                            : `Copy ${method.name} account number`
                        }
                        onClick={() =>
                          copyPaymentDetails(method.number)
                        }
                      >
                        {copiedNumber === method.number ? (
                          <>
                            <Check size={16} />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            <span>Copy number</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="donation-instructions">
                <h4>How to make a contribution</h4>

                <ol>
                  <li>
                    Choose your preferred payment method.
                  </li>
                  <li>
                    Use the account details displayed above.
                  </li>
                  <li>
                    Enter the amount you wish to contribute.
                  </li>
                  <li>
                    Contact Gracia with your payment confirmation.
                  </li>
                </ol>
              </div>

              <div className="donation-important-note">
                <Heart size={19} />

                <p>
                  Please verify the recipient name and payment details
                  before completing your transaction.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* =================================================
            PARTNERSHIP ENQUIRY
        ================================================= */}

        <section
          className="partnership-enquiry section-padding"
          id="enquiry"
        >
          <div className="container partnership-enquiry-grid">

            <div className="enquiry-information">
              <span className="section-kicker">
                LET'S WORK TOGETHER
              </span>

              <h2>
                Have a partnership
                <span> idea?</span>
              </h2>

              <p>
                We would be glad to hear from you. Tell us about your
                interests and how you would like to collaborate with
                Gracia Education Hub.
              </p>

              <div className="enquiry-contact-list">

                <a href="tel:+265886288400">
                  <span className="enquiry-contact-icon">
                    <Phone size={19} />
                  </span>

                  <span>
                    <small>CALL US</small>
                    <strong>+265 886 288 400</strong>
                  </span>
                </a>

                <a href="tel:+265984333047">
                  <span className="enquiry-contact-icon">
                    <Phone size={19} />
                  </span>

                  <span>
                    <small>ALTERNATIVE CONTACT</small>
                    <strong>+265 984 33 30 47</strong>
                  </span>
                </a>

                <a href="mailto:graciaadmin01@gmail.com">
                  <span className="enquiry-contact-icon">
                    <Mail size={19} />
                  </span>

                  <span>
                    <small>EMAIL US</small>
                    <strong>graciaadmin01@gmail.com</strong>
                  </span>
                </a>

              </div>
            </div>

            <div className="partnership-enquiry-form">
              <h3>Partnership enquiry</h3>

              <p>
                Share your details and proposal with our team.
              </p>

              <form onSubmit={handlePartnershipSubmit}>

                <div className="form-group">
                  <label htmlFor="partner-name">
                    Contact person's name *
                  </label>

                  <input
                    id="partner-name"
                    type="text"
                    value={partnerName}
                    onChange={(event) =>
                      setPartnerName(event.target.value)
                    }
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="partner-organisation">
                    Organisation / Company
                    <span className="optional-label">
                      (Optional)
                    </span>
                  </label>

                  <input
                    id="partner-organisation"
                    type="text"
                    value={organisation}
                    onChange={(event) =>
                      setOrganisation(event.target.value)
                    }
                    placeholder="Organisation name (if applicable)"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="partner-phone">
                      Phone number *
                    </label>

                    <input
                      id="partner-phone"
                      type="tel"
                      value={partnerPhone}
                      onChange={(event) =>
                        setPartnerPhone(event.target.value)
                      }
                      placeholder="+265..."
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="partner-email">
                      Email address
                    </label>

                    <input
                      id="partner-email"
                      type="email"
                      value={partnerEmail}
                      onChange={(event) =>
                        setPartnerEmail(event.target.value)
                      }
                      placeholder="Email address"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="partnership-type">
                    Partnership interest *
                  </label>

                  <select
                    id="partnership-type"
                    value={partnershipType}
                    onChange={(event) =>
                      setPartnershipType(event.target.value)
                    }
                    required
                  >
                    <option value="">
                      Select an opportunity
                    </option>
                    <option>Educational Partnership</option>
                    <option>Technology Partnership</option>
                    <option>Internship and Employment</option>
                    <option>Resource Partnership</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="partner-message">
                    Tell us about your proposal *
                  </label>

                  <textarea
                    id="partner-message"
                    rows={5}
                    value={partnerMessage}
                    onChange={(event) =>
                      setPartnerMessage(event.target.value)
                    }
                    placeholder="Describe your partnership idea..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="partnership-submit-btn"
                >
                  Submit Partnership Enquiry
                  <ArrowRight size={18} />
                </button>

              </form>
            </div>

          </div>
        </section>

        {/* =================================================
            FINAL CALL TO ACTION
        ================================================= */}

        <section className="partnership-final-cta">
          <div className="container partnership-final-inner">

            <div>
              <span>BE PART OF THE JOURNEY</span>

              <h2>
                Let's create opportunities together.
              </h2>

              <p>
                Whether through collaboration, resources or donations,
                your support can help advance education and development.
              </p>
            </div>

            <a href="#donations">
              Support Gracia
              <Heart size={18} />
            </a>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

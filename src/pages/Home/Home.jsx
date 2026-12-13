
import { Link } from "react-router-dom";
import "./Home.css";

import {
  Microscope,
  Building2,
  CalendarDays,
  FileText,
  Wrench,
  Search,
  ArrowRight,
  Database,
  Monitor
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: <Microscope size={25} />,
      title: "Equipment Inventory",
      description:
        "Discover research equipment available across different departments and laboratories.",
      link: "/equipment"
    },
    {
      icon: <Building2 size={25} />,
      title: "Laboratories",
      description:
        "Explore laboratories, their facilities, research activities and access information.",
      link: "/laboratories"
    },
    {
      icon: <Monitor size={25} />,
      title: "Software Inventory",
      description:
        "Find research software, available licenses and department-wise software information.",
      link: "/software"
    },
    {
      icon: <CalendarDays size={25} />,
      title: "Online Booking",
      description:
        "Request access to research equipment and facilities through the booking system.",
      link: "/booking"
    },
    {
      icon: <FileText size={25} />,
      title: "SOP & Manuals",
      description:
        "Access equipment manuals, standard operating procedures and safety instructions.",
      link: "/documents"
    },
    {
      icon: <Wrench size={25} />,
      title: "Maintenance Services",
      description:
        "Submit maintenance requests and track equipment service activities.",
      link: "/services"
    }
  ];

  const quickLinks = [
    {
      icon: <Search size={20} />,
      title: "Find Equipment",
      description: "Search research equipment",
      link: "/equipment"
    },
    {
      icon: <CalendarDays size={20} />,
      title: "Request Booking",
      description: "Request facility access",
      link: "/booking"
    },
    {
      icon: <FileText size={20} />,
      title: "View Documents",
      description: "Read SOPs and manuals",
      link: "/documents"
    },
    {
      icon: <Wrench size={20} />,
      title: "Raise Service Request",
      description: "Report equipment issues",
      link: "/services"
    }
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            RESEARCH & DEVELOPMENT PORTAL
          </span>

          <h1>
            Empowering Research Through
            <span> Shared Facilities & Resources</span>
          </h1>

          <p>
            A centralized platform to discover research equipment,
            explore laboratories, access research software and
            manage institutional facilities at GCET.
          </p>

          <div className="hero-buttons">
            <Link to="/equipment" className="hero-primary-btn">
              Browse Equipment <ArrowRight size={18} />
            </Link>

            <Link to="/laboratories" className="hero-secondary-btn">
              Explore Laboratories
            </Link>
          </div>
        </div>

        <div className="hero-icon">
          <Microscope size={130} strokeWidth={1.2} />
          <div className="hero-icon-caption">
            Research • Innovation • Collaboration
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="section-heading">
          <div>
            <span className="section-label">PORTAL SERVICES</span>
            <h2>Explore Research Facilities</h2>
            <p>
              Everything you need to access and manage research resources.
            </p>
          </div>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <Link
              to={feature.link}
              className="feature-card"
              key={index}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <span className="feature-link">
                Explore <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="quick-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">QUICK ACCESS</span>
              <h2>What Would You Like To Do?</h2>
              <p>
                Access frequently used portal services quickly.
              </p>
            </div>
          </div>

          <div className="quick-grid">
            {quickLinks.map((item, index) => (
              <Link
                to={item.link}
                className="quick-card"
                key={index}
                style={{
                  textDecoration: "none",
                  color: "inherit"
                }}
              >
                <div className="quick-icon">
                  {item.icon}
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowRight size={18} className="quick-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="announcements-section container">
        <div className="section-heading">
          <div>
            <span className="section-label">LATEST UPDATES</span>
            <h2>Announcements & Notices</h2>
            <p>
              Important research facility updates and information.
            </p>
          </div>
        </div>

        <div className="announcement-empty">
          <Database size={30} />
          <h3>No announcements available</h3>
          <p>
            Research facility announcements will appear here
            when published by the administration.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Home;